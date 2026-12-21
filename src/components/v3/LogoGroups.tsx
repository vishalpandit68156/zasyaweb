import Image from 'next/image';
import type { CSSProperties } from 'react';
import { logoBox, LOGO_AREA_WALL } from '@/lib/logoScale';
import { LOGO_ASSETS, type LogoAssetPath } from '@/data/logoAssets';

/**
 * Two labeled logo groups on `/email-marketing-agency` (T-29461): clients we
 * did platform and tech work for, and products we built. See `logoGroups` in
 * `src/data/lifecycleEmail.ts` for why they are two groups and never one grid.
 *
 * SELF-HIDING, like `LogoStrip`: a mark whose file is not a known logo asset is
 * drawn as its plain text name (never a grey box), and a group with no marks
 * renders nothing. A server component: nothing here moves.
 */
export interface LogoMark {
  name: string;
  src: LogoAssetPath;
}
export interface LogoGroup {
  label: string;
  note?: string;
  marks: LogoMark[];
}

function Group({ group }: { group: LogoGroup }) {
  if (group.marks.length === 0) return null;
  return (
    <div className="lp-logos-group">
      <p className="lp-logos-label">{group.label}</p>
      <ul className="lp-logos-list">
        {group.marks.map((mark) => {
          const known = mark.src in LOGO_ASSETS;
          const box = known ? logoBox(mark.src, LOGO_AREA_WALL) : null;
          return (
            <li key={mark.name} className="lp-logos-mark">
              {box ? (
                <Image
                  src={mark.src}
                  alt={mark.name}
                  width={box.w}
                  height={box.h}
                  style={{ '--logo-h': `${box.h}px` } as CSSProperties}
                  sizes="(max-width: 720px) 40vw, 220px"
                />
              ) : (
                <span className="lp-logos-text">{mark.name}</span>
              )}
            </li>
          );
        })}
      </ul>
      {group.note && <p className="lp-logos-note">{group.note}</p>}
    </div>
  );
}

export function LogoGroups({ groups }: { groups: LogoGroup[] }) {
  if (groups.every((g) => g.marks.length === 0)) return null;
  return (
    <div className="lp-logos">
      {groups.map((g) => (
        <Group key={g.label} group={g} />
      ))}
    </div>
  );
}
