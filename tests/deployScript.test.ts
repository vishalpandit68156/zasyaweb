import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

// T-30362: scripts/deploy.sh in a temp dir, against a temp git repo, with npm,
// pm2 and curl stubbed on PATH. Every stub appends its calls to one log, so the
// tests assert the ORDER of events, not just the end state.

const SCRIPT = resolve(import.meta.dirname, '..', 'scripts', 'deploy.sh');
const LIVE_PORT = '4321'; // what the pm2 stub reports as PORT; the curl stub answers 200 there

const NPM = `#!/usr/bin/env bash
echo "npm $*" >> "$LOG"
case "$1" in
  install) [ -f "$STATE/npm_install_fail" ] && exit 1; exit 0 ;;
  run)
    n=$(cat "$STATE/build_calls" 2>/dev/null || echo 0); n=$((n+1)); echo $n > "$STATE/build_calls"
    fails=$(cat "$STATE/build_fails" 2>/dev/null || echo 0)
    echo "build NEXT_DIST_DIR=$NEXT_DIST_DIR SITEMAP_OUT_DIR=$SITEMAP_OUT_DIR" >> "$LOG"
    mkdir -p "$NEXT_DIST_DIR"
    if [ "$n" -le "$fails" ]; then echo partial > "$NEXT_DIST_DIR/partial"; exit 1; fi
    mkdir -p "$SITEMAP_OUT_DIR"
    echo NEW > "$NEXT_DIST_DIR/BUILD_ID"
    printf 'User-agent: *\\nAllow: /\\n' > "$SITEMAP_OUT_DIR/robots.txt"
    echo NEW-SITEMAP > "$SITEMAP_OUT_DIR/sitemap.xml"
    ;;
esac
`;

const PM2 = `#!/usr/bin/env bash
echo "pm2 $*" >> "$LOG"
case "$1" in
  restart)
    echo "restart-sees BUILD=$(cat .next/BUILD_ID 2>/dev/null || echo none) HEAD=$(git rev-parse --short HEAD)" >> "$LOG"
    n=$(cat "$STATE/pm2_restarts" 2>/dev/null || echo 0); echo $((n+1)) > "$STATE/pm2_restarts"
    # crash loop: the counter keeps moving after the restart
    [ -f "$STATE/pm2_crashloop" ] && echo $((n+2)) > "$STATE/pm2_restarts"
    ;;
  jlist)
    [ -f "$STATE/pm2_unknown" ] && { echo "[]"; exit 0; }
    n=$(cat "$STATE/pm2_restarts" 2>/dev/null || echo 0)
    # a crash-looping app bumps its counter on every poll
    [ -f "$STATE/pm2_crashloop" ] && [ "$n" -gt 0 ] && echo $((n+1)) > "$STATE/pm2_restarts"
    # pm2_args: PORT is not in the environment, the port is in the app's arguments
    port='"PORT":"${LIVE_PORT}"'
    [ -f "$STATE/pm2_args" ] && port="\\"args\\":$(cat "$STATE/pm2_args")"
    echo "[{\\"name\\":\\"zasya-app\\",\\"pm2_env\\":{\\"status\\":\\"online\\",\\"restart_time\\":$n,$port}}]"
    ;;
esac
exit 0
`;

const CURL = `#!/usr/bin/env bash
url="\${@: -1}"
echo "curl $url" >> "$LOG"
port=$(echo "$url" | sed -E 's#http://127.0.0.1:([0-9]+).*#\\1#')
build=$(cat .next/BUILD_ID 2>/dev/null || echo none)
if [ "$port" = "$(cat "$STATE/live_port" 2>/dev/null)" ]; then
  if [ -f "$STATE/health_fail_on_new" ] && [ "$build" = "NEW" ]; then printf '\\n502'; exit 0; fi
  # -w '\\n%{http_code}' appends the code after the body
  if [ -f "$STATE/no_marker" ]; then printf '<html>some other app</html>\\n200'; exit 0; fi
  printf '<html><link rel="canonical" href="https://zasyasolutions.com/"/></html>\\n200'; exit 0
fi
printf '\\n000'; exit 7
`;

type Opts = {
  buildFails?: number;
  npmInstallFails?: boolean;
  healthFailsOnNew?: boolean;
  noLivePort?: boolean; // nothing answers 200 before the swap
  pm2Unknown?: boolean;
  pm2Args?: unknown; // PM2 has no PORT; these are the app's arguments
  crashLoop?: boolean;
  noPrevBuild?: boolean; // first deploy ever: no .next
  depsChange?: boolean; // the new commit changes package.json
  envFiles?: Record<string, string>;
  otherApp?: boolean; // the port answers 200, but not with this site's marker
  interrupted?: boolean; // an earlier run died after \`mv .next .next-prev\`: no .next, good build in .next-prev
  swapMvFails?: boolean; // the second rename (.next-new -> .next) fails
  without?: string[]; // stubs / tools missing from PATH
};

const sh = (cwd: string, cmd: string, env: Record<string, string> = {}) => {
  const r = spawnSync('bash', ['-c', cmd], { cwd, encoding: 'utf8', env: { ...process.env, ...env } });
  assert.equal(r.status, 0, `${cmd}\n${r.stderr}`);
  return r.stdout.trim();
};

function setup(opts: Opts = {}) {
  const root = mkdtempSync(join(tmpdir(), 'deploy-test-'));
  const app = join(root, 'app');
  const bin = join(root, 'bin');
  const state = join(root, 'state');
  const log = join(root, 'calls.log');
  for (const d of [bin, state]) mkdirSync(d);
  writeFileSync(log, '');
  for (const [name, body] of [['npm', NPM], ['pm2', PM2], ['curl', CURL]]) {
    writeFileSync(join(bin, name), body);
    chmodSync(join(bin, name), 0o755);
  }
  const g = 'git -c user.email=t@t -c user.name=t';
  sh(root, `git init -q --bare -b develop origin.git && git clone -q origin.git app 2>/dev/null`);
  sh(app, `git checkout -q -b develop && mkdir public scripts && echo '{"v":1}' > package.json && echo lock1 > package-lock.json`);
  sh(app, `printf '.env*\\n/.next*/\\n' > .gitignore && printf '# committed\\nUser-agent: *\\nDisallow: /\\n' > public/robots.txt && echo COMMITTED > public/sitemap.xml && echo one > page.txt`);
  sh(app, `${g} add -A && ${g} commit -qm one && git push -q origin develop`);
  const oldCommit = sh(app, 'git rev-parse HEAD');
  const second = opts.depsChange === false ? 'echo two > page.txt' : `echo '{"v":2}' > package.json && echo lock2 > package-lock.json && echo two > page.txt`;
  sh(app, `${second} && ${g} commit -qam two && git push -q origin develop && git reset -q --hard ${oldCommit}`);
  const newCommit = sh(app, 'git rev-parse origin/develop');

  // What is live now: the previous build, generated sitemap files, node_modules.
  mkdirSync(join(app, 'node_modules'));
  writeFileSync(join(app, 'public', 'robots.txt'), 'LIVE-ROBOTS\nAllow: /\n');
  writeFileSync(join(app, 'public', 'sitemap.xml'), 'LIVE-SITEMAP\n');
  if (!opts.noPrevBuild) {
    mkdirSync(join(app, '.next'));
    writeFileSync(join(app, '.next', 'BUILD_ID'), 'OLD\n');
  }
  const env = opts.envFiles ?? { '.env': 'NEXT_PUBLIC_ALLOW_INDEXING=true\n' };
  for (const [f, body] of Object.entries(env)) writeFileSync(join(app, f), body);

  writeFileSync(join(state, 'build_fails'), String(opts.buildFails ?? 0));
  if (opts.npmInstallFails) writeFileSync(join(state, 'npm_install_fail'), '1');
  if (opts.healthFailsOnNew) writeFileSync(join(state, 'health_fail_on_new'), '1');
  if (!opts.noLivePort) writeFileSync(join(state, 'live_port'), LIVE_PORT);
  if (opts.pm2Unknown) writeFileSync(join(state, 'pm2_unknown'), '1');
  if (opts.pm2Args) writeFileSync(join(state, 'pm2_args'), JSON.stringify(opts.pm2Args));
  if (opts.crashLoop) writeFileSync(join(state, 'pm2_crashloop'), '1');
  if (opts.otherApp) writeFileSync(join(state, 'no_marker'), '1');
  if (opts.interrupted) {
    rmSync(join(app, '.next'), { recursive: true, force: true });
    mkdirSync(join(app, '.next-prev'));
    writeFileSync(join(app, '.next-prev', 'BUILD_ID'), 'PREVGOOD\n');
  }
  if (opts.swapMvFails) {
    writeFileSync(join(bin, 'mv'), '#!/usr/bin/env bash\nif [ "$1" = ".next-new" ]; then echo "mv $*" >> "$LOG"; exit 1; fi\nexec /bin/mv "$@"\n');
    chmodSync(join(bin, 'mv'), 0o755);
  }
  // A PATH with only the stubs, git and node: for the "tool missing" preflight tests.
  const tools = join(root, 'tools');
  mkdirSync(tools);
  for (const t of ['git', 'node']) {
    const p = sh(root, `command -v ${t}`);
    spawnSync('ln', ['-s', p, join(tools, t)]);
  }
  for (const w of opts.without ?? []) rmSync(join(bin, w), { force: true });
  const path = opts.without ? `${bin}:${tools}:/usr/bin:/bin` : `${bin}:${process.env.PATH}`;

  const run = () =>
    spawnSync('bash', [SCRIPT], {
      cwd: app,
      encoding: 'utf8',
      env: {
        ...process.env,
        PATH: path,
        LOG: log,
        STATE: state,
        TARGET_DIR: app,
        DEPLOY_RETRY_WAIT: '0',
        DEPLOY_HEALTH_TIMEOUT: '2',
        DEPLOY_HEALTH_INTERVAL: '1',
        DEPLOY_FALLBACK_WAIT: '2',
      },
    });
  const calls = () => readFileSync(log, 'utf8').split('\n').filter(Boolean);
  const read = (p: string) => readFileSync(join(app, p), 'utf8');
  const head = () => sh(app, 'git rev-parse HEAD');
  const count = (re: RegExp) => calls().filter((l) => re.test(l)).length;
  const cleanup = () => rmSync(root, { recursive: true, force: true });
  return { app, run, calls, read, head, count, cleanup, oldCommit, newCommit, state };
}

const idx = (calls: string[], re: RegExp) => calls.findIndex((l) => re.test(l));

test('success: build into .next-new while live, swap, exactly one restart, never pm2 stop', () => {
  const t = setup();
  try {
    const r = t.run();
    assert.equal(r.status, 0, r.stdout + r.stderr);
    const c = t.calls();
    assert.ok(c.some((l) => l === 'npm install'), 'deps changed, so npm install ran');
    assert.ok(!c.some((l) => /npm ci/.test(l)), 'never npm ci');
    assert.ok(c.includes('build NEXT_DIST_DIR=.next-new SITEMAP_OUT_DIR=.next-new/sitemap-out'));
    assert.equal(t.count(/^pm2 restart zasya-app$/), 1, 'exactly one restart');
    assert.equal(t.count(/^pm2 stop/), 0, 'never pm2 stop');
    assert.equal(t.count(/^pm2 start/), 0);
    // Nothing that acts on the app happens before the build is done.
    const build = idx(c, /^build /);
    const restart = idx(c, /^pm2 restart/);
    assert.ok(build > -1 && restart > build);
    assert.ok(!c.slice(0, build).some((l) => /^pm2 (restart|stop|start|save)/.test(l)));
    assert.ok(idx(c, /^pm2 save/) > restart, 'save after the restart');
    // The restart saw the NEW build on the NEW commit.
    assert.ok(c.includes(`restart-sees BUILD=NEW HEAD=${t.newCommit.slice(0, 7)}`), c.join('\n'));
    assert.equal(t.read('.next/BUILD_ID').trim(), 'NEW');
    assert.equal(t.read('.next-prev/BUILD_ID').trim(), 'OLD');
    assert.equal(existsSync(join(t.app, '.next-new')), false);
    assert.equal(t.head(), t.newCommit);
    // robots.txt and the sitemap come from the new build.
    assert.match(t.read('public/robots.txt'), /^Allow: \/$/m);
    assert.equal(t.read('public/sitemap.xml').trim(), 'NEW-SITEMAP');
    assert.match(r.stdout, /Health check passed/);
  } finally {
    t.cleanup();
  }
});

test('success without dependency changes skips npm install', () => {
  const t = setup({ depsChange: false });
  try {
    const r = t.run();
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.equal(t.count(/^npm install/), 0);
    assert.match(r.stdout, /skipping npm install/);
  } finally {
    t.cleanup();
  }
});

test('build fails 3 times: app never touched, .next and public untouched, commit restored, non-zero', () => {
  const t = setup({ buildFails: 3 });
  try {
    const r = t.run();
    assert.notEqual(r.status, 0);
    assert.equal(t.count(/^build /), 3, 'three tries in total');
    assert.equal(t.count(/^pm2 (stop|restart|start|save)/), 0, 'the app is never stopped or restarted');
    assert.equal(t.read('.next/BUILD_ID').trim(), 'OLD');
    assert.equal(existsSync(join(t.app, '.next-new')), false, 'half-built folder removed');
    assert.equal(existsSync(join(t.app, '.next-prev')), false);
    assert.equal(t.head(), t.oldCommit, 'checkout back on the commit that was running');
    assert.equal(t.read('public/robots.txt'), 'LIVE-ROBOTS\nAllow: /\n', 'live public/ files survive the reset');
    assert.equal(t.read('public/sitemap.xml'), 'LIVE-SITEMAP\n');
    // deps differed between the commits, so node_modules is put back in place (install, never ci)
    assert.equal(t.count(/^npm install$/), 2, 'one install for the new deps, one to restore the old');
    assert.match(r.stdout, /DEPLOY FAILED/);
  } finally {
    t.cleanup();
  }
});

test('build fails once, then passes: deploys', () => {
  const t = setup({ buildFails: 1 });
  try {
    const r = t.run();
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.equal(t.count(/^build /), 2);
    assert.equal(t.count(/^pm2 restart zasya-app$/), 1);
    assert.equal(t.read('.next/BUILD_ID').trim(), 'NEW');
    assert.equal(existsSync(join(t.app, '.next-new', 'partial')), false);
  } finally {
    t.cleanup();
  }
});

test('npm install fails: no build, app untouched, commit restored, non-zero', () => {
  const t = setup({ npmInstallFails: true });
  try {
    const r = t.run();
    assert.notEqual(r.status, 0);
    assert.equal(t.count(/^build /), 0);
    assert.equal(t.count(/^pm2 (stop|restart|start|save)/), 0);
    assert.equal(t.read('.next/BUILD_ID').trim(), 'OLD');
    assert.equal(t.head(), t.oldCommit);
    assert.equal(t.read('public/robots.txt'), 'LIVE-ROBOTS\nAllow: /\n');
  } finally {
    t.cleanup();
  }
});

test('health check fails after the swap: previous build, public files and commit restored, restarted, non-zero', () => {
  const t = setup({ healthFailsOnNew: true });
  try {
    const r = t.run();
    assert.notEqual(r.status, 0);
    const c = t.calls();
    assert.equal(t.count(/^pm2 restart zasya-app$/), 2, 'one restart for the new build, one for the rollback');
    assert.equal(t.count(/^pm2 stop/), 0);
    assert.equal(t.count(/^pm2 save/), 0, 'a failed deploy is not saved');
    assert.equal(t.read('.next/BUILD_ID').trim(), 'OLD');
    assert.equal(existsSync(join(t.app, '.next-prev')), false);
    assert.equal(existsSync(join(t.app, '.next-failed')), false);
    assert.equal(t.head(), t.oldCommit);
    assert.equal(t.read('public/robots.txt'), 'LIVE-ROBOTS\nAllow: /\n');
    assert.equal(t.read('public/sitemap.xml'), 'LIVE-SITEMAP\n');
    const lastRestartView = c.filter((l) => l.startsWith('restart-sees')).pop();
    assert.equal(lastRestartView, `restart-sees BUILD=OLD HEAD=${t.oldCommit.slice(0, 7)}`);
    assert.match(r.stdout, /Rolling back/);
  } finally {
    t.cleanup();
  }
});

test('indexing gate off: nothing changes at all', () => {
  const t = setup({ envFiles: { '.env': 'NEXT_PUBLIC_ALLOW_INDEXING=true\n', '.env.local': 'NEXT_PUBLIC_ALLOW_INDEXING=false\n' } });
  try {
    const r = t.run();
    assert.notEqual(r.status, 0);
    assert.match(r.stdout, /ABORT: the effective NEXT_PUBLIC_ALLOW_INDEXING is 'false' \(from \.env\.local\)/);
    assert.deepEqual(t.calls(), [], 'no npm, pm2 or curl call');
    assert.equal(t.head(), t.oldCommit, 'checkout not even updated');
    assert.equal(t.read('.next/BUILD_ID').trim(), 'OLD');
    assert.equal(t.read('public/robots.txt'), 'LIVE-ROBOTS\nAllow: /\n');
  } finally {
    t.cleanup();
  }
});

test('indexing gate: no env file at all aborts, and the three warnings print when their keys are missing', () => {
  const none = setup({ envFiles: {} });
  try {
    const r = none.run();
    assert.notEqual(r.status, 0);
    assert.match(r.stdout, /\(none: the build will run with NO configuration\)/);
    assert.deepEqual(none.calls(), []);
  } finally {
    none.cleanup();
  }
  const t = setup();
  try {
    const r = t.run();
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /WARNING: NEXT_PUBLIC_GA_ID is unset/);
    assert.match(r.stdout, /WARNING: RESEND_API_KEY is unset/);
    assert.match(r.stdout, /WARNING: FOLIORIPPLE_API_KEY is unset/);
  } finally {
    t.cleanup();
  }
});

test('first deploy ever (no .next): builds, swaps, restarts once, no .next-prev', () => {
  const t = setup({ noPrevBuild: true });
  try {
    const r = t.run();
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.equal(t.read('.next/BUILD_ID').trim(), 'NEW');
    assert.equal(existsSync(join(t.app, '.next-prev')), false);
    assert.equal(t.count(/^pm2 restart zasya-app$/), 1);
  } finally {
    t.cleanup();
  }
});

test('no port answers before the swap: PM2 fallback check passes, and says so', () => {
  const t = setup({ noLivePort: true });
  try {
    const r = t.run();
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /no candidate port/);
    assert.match(r.stdout, /PM2 check passed/);
    assert.equal(t.count(/^pm2 restart zasya-app$/), 1, 'a wrong port guess does not roll back');
  } finally {
    t.cleanup();
  }
});

test('no port answers before the swap and the app crash-loops: rolled back', () => {
  const t = setup({ noLivePort: true, crashLoop: true });
  try {
    const r = t.run();
    assert.notEqual(r.status, 0);
    assert.match(r.stdout, /PM2 check failed/);
    assert.equal(t.read('.next/BUILD_ID').trim(), 'OLD');
    assert.equal(t.head(), t.oldCommit);
  } finally {
    t.cleanup();
  }
});

test('preflight: a missing pm2 or npm aborts before anything changes, naming the tool', () => {
  for (const tool of ['pm2', 'npm']) {
    const t = setup({ without: [tool] });
    try {
      const r = t.run();
      assert.notEqual(r.status, 0, tool);
      assert.match(r.stdout, new RegExp(`ABORT: not on PATH for this shell:.*\\b${tool}\\b`));
      assert.deepEqual(t.calls(), []);
      assert.equal(t.head(), t.oldCommit, 'checkout untouched');
      assert.equal(t.read('.next/BUILD_ID').trim(), 'OLD');
    } finally {
      t.cleanup();
    }
  }
});

test('CI: the deploy ssh runs a LOGIN shell (bash -l -s) and set -u comes after the profile', () => {
  const ci = readFileSync(resolve(import.meta.dirname, '..', '.gitlab-ci.yml'), 'utf8');
  const job = ci.slice(ci.indexOf('deploy_staging:'), ci.indexOf('THIS JOB HAS NEVER RUN'));
  assert.match(job, /ssh -o StrictHostKeyChecking=no "\$SSH_USER@\$SSH_HOST" bash -l -s << EOF/);
  const body = job.slice(job.indexOf('bash -l -s << EOF'));
  assert.ok(body.indexOf('set -euo pipefail') > -1, 'strict mode is the first line of the piped script, i.e. after the profile ran');
});

test('an interrupted earlier swap (.next missing, .next-prev present) is recovered, not deleted', () => {
  const t = setup({ interrupted: true });
  try {
    const r = t.run();
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /Recovering \.next from an interrupted swap/);
    assert.equal(t.read('.next-prev/BUILD_ID').trim(), 'PREVGOOD', 'the recovered build is now the previous one');
    assert.equal(t.read('.next/BUILD_ID').trim(), 'NEW');
  } finally {
    t.cleanup();
  }
});

test('interrupted swap, build then fails: the recovered build is back in .next and live', () => {
  const t = setup({ interrupted: true, buildFails: 3 });
  try {
    const r = t.run();
    assert.notEqual(r.status, 0);
    assert.equal(t.read('.next/BUILD_ID').trim(), 'PREVGOOD');
    assert.equal(t.count(/^pm2 (stop|restart|start|save)/), 0);
  } finally {
    t.cleanup();
  }
});

test('the second rename of the swap fails: previous build put back, no restart, checkout restored, non-zero', () => {
  const t = setup({ swapMvFails: true });
  try {
    const r = t.run();
    assert.notEqual(r.status, 0);
    assert.match(r.stdout, /the swap did not complete/);
    assert.equal(t.read('.next/BUILD_ID').trim(), 'OLD');
    assert.equal(existsSync(join(t.app, '.next-prev')), false);
    assert.equal(existsSync(join(t.app, '.next-new')), false);
    assert.equal(t.count(/^pm2 (stop|restart|start|save)/), 0, 'the app is not restarted');
    assert.equal(t.head(), t.oldCommit);
    assert.equal(t.read('public/robots.txt'), 'LIVE-ROBOTS\nAllow: /\n', 'public files put back');
    assert.equal(t.read('public/sitemap.xml'), 'LIVE-SITEMAP\n');
  } finally {
    t.cleanup();
  }
});

test('another app answering 200 without this site\'s marker is not chosen: PM2 fallback is used', () => {
  const t = setup({ otherApp: true });
  try {
    const r = t.run();
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /no candidate port/);
    assert.match(r.stdout, /PM2 check passed/);
    assert.doesNotMatch(r.stdout, /Health check passed/);
  } finally {
    t.cleanup();
  }
});

test('the health check reads the port from PM2 (not a guess): a 3000 that answers is not used when PM2 says otherwise', () => {
  const t = setup();
  try {
    const r = t.run();
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.ok(t.calls().some((l) => l === `curl http://127.0.0.1:${LIVE_PORT}/`));
    assert.match(r.stdout, new RegExp(`GET http://127.0.0.1:${LIVE_PORT}/ answers 200`));
  } finally {
    t.cleanup();
  }
});

// The live app is started as `npm start -- -p <port>`, with no PORT in PM2's environment.
for (const pm2Args of [
  ['start', '--', '-p', LIVE_PORT],
  ['start', '--', '--port', LIVE_PORT],
  ['start', '--', `--port=${LIVE_PORT}`],
  `start -- -p ${LIVE_PORT}`,
]) {
  test(`the health check finds the port in the PM2 arguments: ${JSON.stringify(pm2Args)}`, () => {
    const t = setup({ pm2Args });
    try {
      const r = t.run();
      assert.equal(r.status, 0, r.stdout + r.stderr);
      assert.match(r.stdout, new RegExp(`Health check passed: 200 from http://127.0.0.1:${LIVE_PORT}/`));
      assert.doesNotMatch(r.stdout, /Falling back to PM2/);
    } finally {
      t.cleanup();
    }
  });
}

test('port in the PM2 arguments: an app that is online but does not answer is rolled back', () => {
  const t = setup({ pm2Args: ['start', '--', '-p', LIVE_PORT], healthFailsOnNew: true });
  try {
    const r = t.run();
    assert.equal(r.status, 1, r.stdout + r.stderr);
    assert.equal(t.read('.next/BUILD_ID').trim(), 'OLD');
    assert.equal(t.head(), t.oldCommit);
  } finally {
    t.cleanup();
  }
});

// Ubuntu's stock ~/.bash_logout fails without a console. In a login shell under
// `set -e` that failure replaces the exit status, so good deploys showed as failed.
for (const rc of [0, 7]) {
  test(`CI: a failing ~/.bash_logout does not change the job result (deploy exits ${rc})`, () => {
    const ci = readFileSync(resolve(import.meta.dirname, '..', '.gitlab-ci.yml'), 'utf8');
    const heredoc = /bash -l -s << EOF\n([\s\S]*?)\n\s*EOF\n/.exec(ci)?.[1] ?? '';
    const tail = heredoc.slice(heredoc.indexOf('rc=0')).replaceAll('\\$', '$');
    assert.match(tail, /^rc=0\n/);
    const home = mkdtempSync(join(tmpdir(), 'deploy-logout-'));
    try {
      writeFileSync(join(home, '.bash_logout'), '[ -d / ] && false\n');
      writeFileSync(join(home, 'deploy.sh'), `exit ${rc}\n`);
      const r = spawnSync('bash', ['-l', '-s'], {
        encoding: 'utf8',
        input: `set -euo pipefail\nDEPLOY_SCRIPT="$HOME/deploy.sh"\n${tail}\n`,
        env: { ...process.env, HOME: home, TARGET_DIR: home },
      });
      assert.equal(r.status, rc, r.stdout + r.stderr);
      assert.equal(existsSync(join(home, 'deploy.sh')), false, 'the temp script is removed');
    } finally {
      rmSync(home, { recursive: true, force: true });
    }
  });
}
