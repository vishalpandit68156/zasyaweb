import './aliasHook.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// T-30338: /api/contact must not report success when the notification email was
// refused (Resend returns {data, error} instead of throwing), and the audit
// wedges ask for a website. Resend talks over fetch, so a fake global fetch
// stands in for it: nothing here reaches the network or a real key.
process.env.RESEND_API_KEY = 're_test_dummy';
const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

const { POST } = await import('../src/app/api/contact/route.ts');
const { NextRequest } = await import('next/server');
const { isPlausibleWebsite, wedgePayload } = await import('../src/lib/leadPayload.ts');

let n = 0;
function req(body: unknown) {
  return new NextRequest('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': `10.9.0.${++n}` },
    body: JSON.stringify(body),
  });
}
const lead = { name: 'Ada Lovelace', email: 'ada@example.com', message: 'Requested: x' };

/** Fake Resend: the notification goes to hello@, the auto-reply to the visitor. */
async function withResend(
  refuse: { notify?: boolean; reply?: boolean; throwNotify?: boolean },
  run: (sent: { to: string; html: string }[]) => Promise<void>,
) {
  const realFetch = globalThis.fetch;
  const realErr = console.error;
  const sent: { to: string; html: string }[] = [];
  console.error = () => {};
  globalThis.fetch = (async (_url: string, init: { body: string }) => {
    const b = JSON.parse(init.body);
    const isReply = b.to === lead.email || b.to?.[0] === lead.email;
    sent.push({ to: String(b.to), html: b.html });
    if (!isReply && refuse.throwNotify) throw new Error('network down');
    const refused = isReply ? refuse.reply : refuse.notify;
    return refused
      ? new Response(JSON.stringify({ name: 'validation_error', statusCode: 403, message: 'domain not verified' }), { status: 403 })
      : new Response(JSON.stringify({ id: 'em_1' }), { status: 200 });
  }) as unknown as typeof fetch;
  try {
    await run(sent);
  } finally {
    globalThis.fetch = realFetch;
    console.error = realErr;
  }
}

test('route: notification refused by Resend -> 500 ok:false telling the visitor to email hello@', async () => {
  await withResend({ notify: true }, async (sent) => {
    const res = await POST(req(lead));
    assert.equal(res.status, 500);
    const json = await res.json();
    assert.equal(json.ok, false);
    assert.match(json.error, /hello@zasyasolutions\.com/);
    assert.equal(sent.length, 1, 'no auto-reply for a lead we did not receive');
  });
});

test('route: notification that throws -> 500 ok:false with the hello@ message', async () => {
  await withResend({ throwNotify: true }, async () => {
    const res = await POST(req(lead));
    assert.equal(res.status, 500);
    assert.match((await res.json()).error, /hello@zasyasolutions\.com/);
  });
});

test('route: auto-reply refused -> still 200 ok:true', async () => {
  await withResend({ reply: true }, async (sent) => {
    const res = await POST(req(lead));
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { ok: true });
    assert.equal(sent.length, 2);
  });
});

test('route: failures do not log the lead personal data', async () => {
  const realFetch = globalThis.fetch;
  const realErr = console.error;
  const logged: string[] = [];
  console.error = (...a: unknown[]) => logged.push(a.map((x) => JSON.stringify(x) ?? String(x)).join(' '));
  globalThis.fetch = (async () =>
    new Response(JSON.stringify({ name: 'validation_error', statusCode: 403, message: 'domain not verified' }), { status: 403 })) as unknown as typeof fetch;
  try {
    await POST(req(lead));
    assert.ok(logged.length > 0, 'the failure is logged');
    assert.doesNotMatch(logged.join('\n'), /ada@example\.com|Ada|Lovelace/);
  } finally {
    globalThis.fetch = realFetch;
    console.error = realErr;
  }
});

test('route: website is escaped in the notification as a Website row, text not a link', async () => {
  await withResend({}, async (sent) => {
    const res = await POST(req({ ...lead, website: 'x.com/<script>"a"' }));
    assert.equal(res.status, 200);
    const html = sent[0].html;
    assert.match(html, /Website<\/td>/);
    assert.match(html, /x\.com\/&lt;script&gt;&quot;a&quot;/);
    assert.doesNotMatch(html, /<script>/);
    assert.doesNotMatch(html, /href="[^"]*x\.com/);
  });
});

test('route: website is capped at 200 characters and omitted when absent', async () => {
  await withResend({}, async (sent) => {
    await POST(req({ ...lead, website: 'a'.repeat(300) }));
    assert.match(sent[0].html, new RegExp(`>a{200}<`));
    assert.doesNotMatch(sent[0].html, /a{201}/);
  });
  await withResend({}, async (sent) => {
    await POST(req(lead));
    assert.doesNotMatch(sent[0].html, /Website<\/td>/);
  });
});

test('isPlausibleWebsite: accepts a bare domain, www and a full URL', () => {
  for (const ok of ['yourstore.com', 'www.x.com', 'https://x.com/path', ' http://shop.example.co.uk ', 'x.com/a?b=1']) {
    assert.equal(isPlausibleWebsite(ok), true, ok);
  }
});

test('isPlausibleWebsite: rejects empty, spaces, no dot, bare protocol', () => {
  for (const bad of ['', '   ', 'my store.com', 'yourstore', 'https://', 'x.', '.com', 'localhost', 'a b']) {
    assert.equal(isPlausibleWebsite(bad), false, JSON.stringify(bad));
  }
});

const base = {
  name: 'A', email: 'a@b.co', honeypot: '', requestLabel: 'Flow audit', revenue: '', source: {},
};

test('wedgePayload: website travels as a field and a message line; agency payload unchanged', () => {
  const p = wedgePayload({ ...base, website: 'yourstore.com' }) as Record<string, string>;
  assert.equal(p.website, 'yourstore.com');
  assert.match(p.message, /^Website: yourstore\.com$/m);
  const agency = wedgePayload({ ...base, company: 'Acme', clients: '5–10' }) as Record<string, string>;
  assert.equal('website' in agency, false);
  assert.doesNotMatch(agency.message, /Website/);
  assert.equal(agency.message, 'Requested: Flow audit\nAgency: Acme\nRetained ecommerce clients: 5–10');
});

test('wiring: WedgeForm asks for the website on the revenue variant only, checks before fetch', () => {
  const src = read('src/components/WedgeForm.tsx');
  assert.match(src, /isPlausibleWebsite\(website\)/);
  assert.ok(src.indexOf('isPlausibleWebsite(website)') < src.indexOf("fetch('/api/contact'"));
  assert.match(src, /Add your website, for example yourstore\.com\./);
  assert.match(src, /inputMode="url"/);
  assert.match(src, /autoComplete="url"/);
  assert.match(src, /name="website"/);
});

test('wiring: the default card sub-line names the website; agency keeps its own formSub', () => {
  assert.match(read('src/app/for/[audience]/[offer]/page.tsx'), /Name, email and website\. No call required\./);
  assert.match(read('src/data/wedges.ts'), /formSub: 'Only name and work email are needed/);
});
