import { Section, SectionHeader } from './Layout';

/**
 * "Watch it explained" — a recorded walkthrough beside the copy that frames it.
 *
 * WHY NOT `VideoTestimonial`. That component is the light-band two-up built
 * around a portrait source cropped to 4:3, with a pull-quote and a citation.
 * This is a dark band, a 16:9 landscape source, and no quote — reusing it
 * would mean a modifier on every one of its rules and a crop that fights the
 * source's own aspect ratio.
 *
 * The file stays on S3 rather than being copied into `public/videos/`: it is
 * ~16:9 screen capture at full length, and the deploy is a `git reset --hard`
 * onto a self-hosted box, so the repo carries it to the server on every push.
 * `preload="metadata"` means a visitor who never plays it pays for a few KB,
 * not the file.
 *
 * The two-up is `.v3-splitcols`, the shared intrinsic track — it folds when
 * 320px will no longer hold a column, so it needs no media query and does not
 * count against the two breakpoints the design system allows.
 */
interface Props {
  eyebrow?: string;
  title: string;
  lede: string;
  /** The mono line under the hairline. Length, and what it is not. */
  note?: string;
  src: string;
  /**
   * The still shown before play. Without it the frame paints empty and there is
   * nothing to click — the video looks broken rather than unplayed.
   */
  poster?: string;
  /** Describes the video for a screen reader; the player has no visible label. */
  label: string;
}

export function Walkthrough({ eyebrow = 'Watch it explained', title, lede, note, src, poster, label }: Props) {
  return (
    <Section tone="dark">
      <div className="v3-splitcols">
        <div>
          <SectionHeader eyebrow={eyebrow} dot title={title} lede={lede} tone="dark" titleMaxCh={24} ledeMaxCh={56} />
          {note && <p className="v3-walkthrough-note">{note}</p>}
        </div>
        <div className="v3-walkthrough-frame">
          <video controls preload="metadata" playsInline poster={poster} aria-label={label}>
            <source src={src} type="video/mp4" />
            Your browser cannot play this video.{' '}
            <a href={src}>Open it directly</a>.
          </video>
        </div>
      </div>
    </Section>
  );
}
