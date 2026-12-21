import { Button, PulseDot } from '@/components/v3';
import { EUGENE } from '@/data';

/**
 * Client video testimonial — the `.v3-video` two-up: cropped player on the
 * left, eyebrow / heading / lede / pull-quote / CTA on the right.
 *
 * Was a hard `1fr 1fr` inline grid, which held the video and the prose side by
 * side all the way down to 320px with no escape hatch — an inline style cannot
 * carry a media query. The layout now lives in `v3.css` and collapses at 900
 * with the rest of the asymmetric two-ups.
 *
 * `/case-studies` composes the same classes inline for the Eugene section.
 */
interface VideoTestimonialProps {
  videoSrc?: string;
  /** Optional. Omit where the enclosing Section carries a SectionHeader — the
      heading below is a scale, not a level, and it must not be the band's only
      heading unless `headingLevel` says so. See the comment on the heading. */
  heading?: string;
  /**
   * The heading's document level, not its size — the class is `v3-h2` either
   * way. Defaults to 3, for the common case where the enclosing Section owns
   * the h2. `/case-studies` draws this band with no SectionHeader at all (the
   * artboard puts the eyebrow, heading and lede inside this right cell), so
   * there the heading below IS the band's h2 and passing 3 would open an
   * h1 → h3 gap.
   */
  headingLevel?: 2 | 3;
  copy?: string;
  quote: string;
  quoter: string;
  ctaLabel?: string;
  ctaHref?: string;
  label?: string;
  /**
   * The eyebrow's text. Defaults to `label`, which is what every caller
   * predating this prop relies on — their label doubles as the eyebrow because
   * it reads as one ("Client video testimonial"). Pass it separately where the
   * two need to differ: `/case-studies` wants the eyebrow to say "Featured
   * client testimonial" while the <video> keeps an aria-label naming Eugene.
   */
  eyebrow?: string;
  /** Still shown before playback. Defaults to Eugene's when the video is his. */
  poster?: string;
}

export default function VideoTestimonial({
  videoSrc = '/videos/eugene-testimonial.mp4',
  heading,
  headingLevel = 3,
  copy,
  quote,
  quoter,
  ctaLabel,
  ctaHref,
  label = 'Client video testimonial',
  eyebrow,
  poster = videoSrc === EUGENE.videoSrc ? EUGENE.videoPoster : undefined,
}: VideoTestimonialProps) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';

  return (
    <div className="v3-video">
      <div className="v3-video-frame">
        <video controls preload="metadata" playsInline src={videoSrc} poster={poster} aria-label={label}>
          Your browser does not support video playback.
        </video>
      </div>
      <div>
        {/* The visible eyebrow belongs to whichever element owns the band's
            heading. When `heading` is omitted the caller's SectionHeader owns
            it and has already drawn an eyebrow, so drawing a second one here
            would stack two. `label` still labels the <video> either way. */}
        {heading && (
          <p className="v3-eyebrow v3-eyebrow--dot">
            <PulseDot />
            {eyebrow ?? label}
          </p>
        )}
        {/* h3 by default — the enclosing Section owns the h2. The class is the
            visual scale, not the level. Both are optional so a caller whose
            Section has no SectionHeader can put the h2 there instead of
            opening an h1 → h3 gap, which is what /ecosystem was doing; a caller
            that draws no SectionHeader at all passes `headingLevel={2}` and
            makes this the band's h2 rather than adding one above. */}
        {heading && <Heading className="v3-h2">{heading}</Heading>}
        {copy && <p className="v3-lead">{copy}</p>}
        <blockquote className="v3-video-quote">&ldquo;{quote}&rdquo;</blockquote>
        <p className="v3-video-cite">— {quoter}</p>
        {ctaLabel && ctaHref && (
          <Button href={ctaHref} variant="out">
            {ctaLabel}
          </Button>
        )}
      </div>
    </div>
  );
}
