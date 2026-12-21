/**
 * A short pulled quote. V3 styling; the approval rule lives with the caller.
 */
interface QuoteSnippetProps {
  quote: string;
  source: string;
  label: string;
}

export default function QuoteSnippet({ quote, source, label }: QuoteSnippetProps) {
  if (!quote) return null;
  return (
    <figure className="v3-snippet">
      <figcaption className="v3-snippet-label">{label}</figcaption>
      <blockquote className="v3-snippet-quote">&ldquo;{quote}&rdquo;</blockquote>
      <cite className="v3-snippet-cite">— {source}</cite>
    </figure>
  );
}
