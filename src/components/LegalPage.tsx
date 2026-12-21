import PageHero from '@/components/PageHero';
import CtaBlock from '@/components/CtaBlock';

interface LegalSection {
  title: string;
  body: string[];
}

interface LegalPageProps {
  eyebrow: string;
  title: string;
  summary: string;
  sections: LegalSection[];
}

export default function LegalPage({ eyebrow, title, summary, sections }: LegalPageProps) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        sub={summary}
        breadcrumbs={[{ label: title }]}
      />

      <section className="section">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="h3" style={{ marginBottom: 16 }}>{section.title}</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {section.body.map((paragraph) => (
                    <p key={paragraph} style={{ fontSize: 15.5, lineHeight: 1.8, color: 'var(--ink-3)' }}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <CtaBlock
        heading="Need a policy clarified?"
        body="If you have a question about billing, project terms, or data handling, our team can walk you through it."
        primaryLabel="Contact Zasya"
        primaryUrl="/contact"
        secondaryLabel="See how we work"
        secondaryUrl="/how-we-work"
        trustText="Human response · Clear next step · No handoff loop"
      />
    </>
  );
}
