interface SectionHeadProps {
  eyebrow?: string;
  title: string;
  accent?: string;
  lead?: string;
  action?: React.ReactNode;
  invert?: boolean;
}

export default function SectionHead({ eyebrow, title, accent, lead, action, invert }: SectionHeadProps) {
  return (
    <div className="section-head reveal">
      <div>
        {eyebrow && (
          <div className="chip" style={{ marginBottom: 24 }}>
            <span className="chip-dot" />{eyebrow}
          </div>
        )}
        <h2 className="h2" style={invert ? { color: '#fff' } : undefined}>
          {title} {accent && <em>{accent}</em>}
        </h2>
      </div>
      {lead && (
        <p className="lead" style={invert ? { color: 'rgba(255,255,255,0.7)' } : undefined}>
          {lead}
        </p>
      )}
      {action}
    </div>
  );
}
