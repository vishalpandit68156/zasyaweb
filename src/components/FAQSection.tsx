'use client';
import { useState } from 'react';
import type { FAQ } from '@/data';

interface FAQSectionProps {
  faqs: FAQ[];
  eyebrow?: string;
  dark?: boolean;
}

export default function FAQSection({ faqs, eyebrow = 'Common questions', dark = false }: FAQSectionProps) {
  const [open, setOpen] = useState<number | null>(null);

  const bg = dark ? '#081a1c' : '#fff';
  const border = dark ? '1px solid rgba(255,255,255,.08)' : '1px solid #e2ecec';
  const col = dark ? '#fff' : '#123338';
  const muted = dark ? 'rgba(255,255,255,.55)' : '#4d6e71';

  return (
    <section style={{ padding: '96px 0', background: dark ? '#040e0f' : bg, borderTop: border }}>
      <div className="wrap">
        <div className="g-faq" style={{ gap: 72 }}>
          <div>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: '#0ccad9', textTransform: 'uppercase', letterSpacing: '.08em' }}>
              — {eyebrow}
            </span>
            <h2 style={{ fontFamily: 'var(--serif)', fontWeight: 400, letterSpacing: '-.025em', lineHeight: 1.12, fontSize: 'clamp(26px,3vw,38px)', color: col, marginTop: 16 }}>
              Questions we hear<br />every time.
            </h2>
            <p style={{ marginTop: 16, fontSize: 14, lineHeight: 1.7, color: muted }}>
              If yours isn&apos;t here, we answer it in the first call.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {faqs.map((f, i) => (
              <div key={i} className="faq-item" onClick={() => setOpen(open === i ? null : i)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 24 }}>
                  <div className="faq-q" style={{ color: col }}>{f.q}</div>
                  <div className="faq-icon" style={{ transform: open === i ? 'rotate(45deg)' : 'none', borderColor: dark ? 'rgba(255,255,255,.15)' : '#e2ecec' }}>+</div>
                </div>
                {open === i && <p className="faq-a" style={{ color: muted }}>{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
