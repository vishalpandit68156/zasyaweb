import type { TeamGroup } from '@/lib/folioripple';

/**
 * T-30340: the "Who you'll hear from" line on a /for/ page.
 *
 * The title and photo come from the same roster /team/ reads, matched by name,
 * so the page cannot drift from /team/. Three cases:
 *
 * - Live roster, person found: the roster's title and photo. No usable photo
 *   means initials, exactly as /team/ does.
 * - Outage fallback roster (`source: 'local'`): its title is the older one in
 *   src/data/team.json, so the wedge's stored title is used instead. The local
 *   roster's repo-hosted photo is still fine.
 * - Person not found: stored title, initials.
 */
export interface Sender {
  name: string;
  title: string;
}

export interface ResolvedSender extends Sender {
  photo?: string;
}

const key = (name: string) => name.trim().toLowerCase().replace(/\s+/g, ' ');

export function resolveSender(
  sender: Sender,
  team: { groups: TeamGroup[]; source: 'folioripple' | 'local' },
): ResolvedSender {
  const member = team.groups
    .flatMap((g) => g.members)
    .find((m) => key(m.name) === key(sender.name));
  const live = team.source === 'folioripple' && member;
  return {
    name: sender.name,
    title: live ? member.role : sender.title,
    photo: member?.photo,
  };
}
