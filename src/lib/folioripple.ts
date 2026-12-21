import teamJson from '@/data/team.json';
import { TEAM_PHOTO_HOSTS } from '@/data/teamPhotoHosts';

/**
 * FolioRipple public API — the source for /team and /careers.
 *
 * Zasya's roster and hiring run on FolioRipple, one of our own products, so
 * neither is maintained twice. Both pages read from here.
 *
 * ── Jobs: the keyed v1 API ────────────────────────────────────────────────
 *   GET https://www.folioripple.com/api/v1/organizations/zasyasolutions/jobs
 *     → { data: [ { id, title, description, roleSummary,
 *                   location, type, applyUrl } ], meta }
 *
 * Auth is `x-api-key: <key>`, NOT a Bearer token — the app's own login token
 * does not work here. A key is scoped to one workspace: no key returns 401,
 * and a valid key aimed at another workspace's URL returns 403.
 *
 * ── Team: the public team-page endpoint ───────────────────────────────────
 *   GET https://www.folioripple.com/api/c/zasyasolutions/team   (no key)
 *     → { members: [ { userId, groupId, designation, bio, profileUrl,
 *                      user: { name, profile_picture } } ],
 *         groups:  [ { id, name, description, order, isPublic } ], ... }
 *
 * This is the endpoint FolioRipple's own public team page reads. v1 has a
 * /team too, but it carries no group at all (verified 2026-09-21), so the page
 * could only ever render one flat section. This one carries the groups set up
 * in FolioRipple — name, description and order — which is what /team is laid
 * out by. It returns only publicly listed members.
 *
 * ── What the payload actually looks like ──────────────────────────────────
 * Records are partial and have to be treated that way. Many members have no
 * usable photo (`null` or `""`), every `bio` is empty, `profileUrl` is null
 * across the board, and designations carry trailing spaces. There is an empty
 * "Unassigned" group whose `memberCount` is negative — so counts are ignored
 * and a group is shown only if a member actually lands in it.
 *
 * Anything missing a name or designation is dropped rather than rendered
 * blank, and a member with no photo renders initials — never a broken image,
 * and never a grey box pretending to be a person.
 *
 * A photo on a host outside TEAM_PHOTO_HOSTS counts as no photo. FolioRipple
 * can carry a LinkedIn-linked avatar (media.licdn.com — seen on 2026-09-22):
 * the optimizer 400s on it, and it is a signed 100px thumbnail that expires
 * anyway. The fix for that person is a photo uploaded to FolioRipple.
 *
 * ── Failure behavior ─────────────────────────────────────────────────────
 * The two pages differ on purpose.
 *
 * `getTeam()` falls back to the committed roster in src/data/team.json when
 * the *transport* fails — network error, non-2xx, unreadable body. A team page
 * is credibility and an empty one is worse than a stale one. It does not fall
 * back because the API returned fewer people than the local file: that is a
 * real answer from a healthy API, and the roster is being filled in on
 * FolioRipple. Delete team.json and this fallback once it is complete.
 *
 * `getJobs()` has no fallback and returns [] on failure, which renders the
 * "nothing open right now" state alongside a live link to the FolioRipple
 * careers list. This replaced src/data/openRoles.md, a hand-maintained file
 * that had drifted into advertising roles that no longer existed — a stale
 * fallback is worse than none when it wastes a candidate's day.
 */

const API_BASE = 'https://www.folioripple.com/api/v1/organizations';
const ORG = 'zasyasolutions';
const PUBLIC_TEAM_URL = `https://www.folioripple.com/api/c/${ORG}/team`;
const API_KEY = process.env.FOLIORIPPLE_API_KEY;

/** A roster changes rarely; an open role closing does not. */
const TEAM_REVALIDATE_SECONDS = 86400;
const JOBS_REVALIDATE_SECONDS = 3600;
const FETCH_TIMEOUT_MS = 5000;

/**
 * Cache tag on the team fetch. A day is right for a roster, but not for the
 * hour after someone updates a photo on FolioRipple, so
 * `/api/revalidate-team` purges this tag on demand.
 */
export const TEAM_CACHE_TAG = 'folioripple-team';

export interface TeamMember {
  name: string;
  role: string;
  photo?: string;
  /** Empty on every record today. Carried so the page can use it when it isn't. */
  bio?: string;
  /** FolioRipple group id; resolved to a section by groupMembers(). */
  groupId?: string;
  profile?: string;
}

export interface TeamGroup {
  group: string;
  desc?: string;
  members: TeamMember[];
}

export interface OpenRole {
  id: string;
  title: string;
  summary: string;
  location: string;
  /** Humanised for display: FULL_TIME → Full-time. */
  type: string;
  applyUrl: string;
}

interface LocalGroup {
  group: string;
  desc: string;
  members: Array<{ name: string; role: string; photo: string }>;
}

/**
 * Fetcher for the keyed v1 API (jobs). Throws on anything that is not a
 * readable 2xx carrying a `data` array; the caller decides what that means.
 */
async function folioripple(path: string, revalidate: number): Promise<unknown[]> {
  if (!API_KEY) throw new Error('FOLIORIPPLE_API_KEY is not set');

  const res = await fetch(`${API_BASE}/${ORG}/${path}`, {
    headers: { 'x-api-key': API_KEY },
    next: { revalidate },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`FolioRipple /${path} returned ${res.status}`);

  const payload: unknown = await res.json();
  const data = (payload as { data?: unknown })?.data;
  if (!Array.isArray(data)) throw new Error(`FolioRipple /${path} returned no data array`);
  return data;
}

/** Absent, empty string and a relative path all mean "no photo". */
function absoluteUrl(value: unknown): string | undefined {
  return typeof value === 'string' && value.startsWith('http') ? value : undefined;
}

/** A photo URL the image optimizer will actually serve; anything else is none. */
function teamPhotoUrl(value: unknown): string | undefined {
  const url = absoluteUrl(value);
  if (!url) return undefined;
  try {
    const { protocol, hostname } = new URL(url);
    return protocol === 'https:' && (TEAM_PHOTO_HOSTS as readonly string[]).includes(hostname)
      ? url
      : undefined;
  } catch {
    return undefined;
  }
}

function nonEmpty(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : undefined;
}

/** The committed roster. The outage fallback for /team, and nothing else. */
function localTeam(): TeamGroup[] {
  return (teamJson.groups as LocalGroup[]).map((g) => ({
    group: g.group,
    desc: g.desc,
    members: g.members.map((m) => ({ name: m.name, role: m.role, photo: m.photo })),
  }));
}

interface PublicGroup {
  id: string;
  name: string;
  desc?: string;
  order: number;
}

/**
 * The public team-page payload. Throws on anything that is not a readable 2xx
 * carrying both arrays, which getTeam() treats as an outage.
 */
async function fetchPublicTeam(): Promise<{ members: unknown[]; groups: unknown[] }> {
  const res = await fetch(PUBLIC_TEAM_URL, {
    next: { revalidate: TEAM_REVALIDATE_SECONDS, tags: [TEAM_CACHE_TAG] },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`FolioRipple team page returned ${res.status}`);

  const payload = (await res.json()) as { members?: unknown; groups?: unknown } | null;
  if (!Array.isArray(payload?.members) || !Array.isArray(payload?.groups)) {
    throw new Error('FolioRipple team page returned no members/groups arrays');
  }
  return { members: payload.members, groups: payload.groups };
}

function toMember(raw: unknown): TeamMember | null {
  if (!raw || typeof raw !== 'object') return null;
  const m = raw as Record<string, unknown>;
  const user = (m.user && typeof m.user === 'object' ? m.user : {}) as Record<string, unknown>;

  // A person needs a name and a designation; without either the card is blank.
  const name = nonEmpty(user.name);
  const role = nonEmpty(m.designation);
  if (!name || !role) return null;

  return {
    name,
    role,
    photo: teamPhotoUrl(user.profile_picture),
    bio: nonEmpty(m.bio),
    groupId: nonEmpty(m.groupId),
    profile: absoluteUrl(m.profileUrl),
  };
}

/** Public groups only, in the order set on FolioRipple. */
function toGroups(raw: unknown[]): PublicGroup[] {
  return raw
    .map((value): PublicGroup | null => {
      if (!value || typeof value !== 'object') return null;
      const g = value as Record<string, unknown>;
      const id = nonEmpty(g.id);
      const name = nonEmpty(g.name);
      if (!id || !name || g.isPublic === false) return null;
      return {
        id,
        name,
        desc: nonEmpty(g.description),
        order: typeof g.order === 'number' ? g.order : Number.MAX_SAFE_INTEGER,
      };
    })
    .filter((g): g is PublicGroup => g !== null)
    .sort((a, b) => a.order - b.order);
}

/**
 * One section per FolioRipple group, in the group order set there; members
 * keep the API's order within a group. A group nobody lands in is dropped
 * (that is how the empty "Unassigned" group disappears). Anyone whose group is
 * missing or not public goes in a trailing "Team" section rather than vanishing.
 */
function groupMembers(members: TeamMember[], groups: PublicGroup[]): TeamGroup[] {
  const known = new Set(groups.map((g) => g.id));
  const sections: TeamGroup[] = groups.map((g) => ({
    group: g.name,
    desc: g.desc,
    members: members.filter((m) => m.groupId === g.id),
  }));
  sections.push({ group: 'Team', members: members.filter((m) => !m.groupId || !known.has(m.groupId)) });
  return sections.filter((s) => s.members.length > 0);
}

export async function getTeam(): Promise<{ groups: TeamGroup[]; source: 'folioripple' | 'local' }> {
  try {
    const raw = await fetchPublicTeam();
    const members = raw.members.map(toMember).filter((m): m is TeamMember => m !== null);
    return { groups: groupMembers(members, toGroups(raw.groups)), source: 'folioripple' };
  } catch (err) {
    // Transport failure only. Stale beats empty on a page that is credibility.
    console.error('[folioripple] team fetch failed, using local roster:', err);
    return { groups: localTeam(), source: 'local' };
  }
}

const EMPLOYMENT_TYPES: Record<string, string> = {
  FULL_TIME: 'Full-time',
  PART_TIME: 'Part-time',
  CONTRACT: 'Contract',
  INTERNSHIP: 'Internship',
  TEMPORARY: 'Temporary',
  FREELANCE: 'Freelance',
};

/** Known enums read properly; an unseen one still reads as words, not SCREAMING_SNAKE. */
function employmentType(value: unknown): string {
  const raw = nonEmpty(value);
  if (!raw) return '';
  return (
    EMPLOYMENT_TYPES[raw.toUpperCase()] ??
    raw.toLowerCase().replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase())
  );
}

function toRole(raw: unknown): OpenRole | null {
  if (!raw || typeof raw !== 'object') return null;
  const j = raw as Record<string, unknown>;

  // Without a title there is nothing to show, and without an applyUrl the row
  // is a dead end — a listing a candidate cannot act on is worse than absent.
  const title = nonEmpty(j.title);
  const applyUrl = absoluteUrl(j.applyUrl);
  if (!title || !applyUrl) return null;

  return {
    id: nonEmpty(j.id) ?? applyUrl,
    title,
    // roleSummary and description are identical in the payload today; prefer
    // the summary field, since that is what it is named for.
    summary: nonEmpty(j.roleSummary) ?? nonEmpty(j.description) ?? '',
    location: nonEmpty(j.location) ?? '',
    type: employmentType(j.type),
    applyUrl,
  };
}

export async function getJobs(): Promise<OpenRole[]> {
  try {
    const raw = await folioripple('jobs', JOBS_REVALIDATE_SECONDS);
    return raw.map(toRole).filter((r): r is OpenRole => r !== null);
  } catch (err) {
    // No fallback by design. An empty list renders the honest "nothing open"
    // state, which still links out to the full FolioRipple careers list.
    console.error('[folioripple] jobs fetch failed, showing no open roles:', err);
    return [];
  }
}
