'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import type { Product } from '@/data';

interface ProductStickyShowcaseProps {
  products: Product[];
}

type LogoTone = 'light' | 'dark';

type ProductVisual = {
  logoSrc: string;
  logoWidth: number;
  logoHeight: number;
  logoTone: LogoTone;
  cardSurface: string;
  cardBorder: string;
  cardGlow: string;
  cardText: string;
  cardMuted: string;
  cardAccent: string;
  cardBadge: string;
};

const PRODUCT_VISUALS: Record<string, ProductVisual> = {
  deskchime: {
    logoSrc: '/assets/product-logos/deskchime-logo.png',
    logoWidth: 540,
    logoHeight: 132,
    logoTone: 'light',
    cardSurface: 'linear-gradient(180deg, rgba(250,253,253,0.98) 0%, rgba(228,240,239,0.96) 100%)',
    cardBorder: 'rgba(171, 241, 248, 0.72)',
    cardGlow: 'rgba(126, 236, 244, 0.38)',
    cardText: '#0a2327',
    cardMuted: 'rgba(10,35,39,0.68)',
    cardAccent: '#0aa092',
    cardBadge: 'rgba(12,202,217,0.16)',
  },
  iamvector: {
    logoSrc: '/assets/product-logos/iamvector-logo-v2.png',
    logoWidth: 554,
    logoHeight: 128,
    logoTone: 'dark',
    cardSurface: 'linear-gradient(180deg, rgba(8,106,118,0.92) 0%, rgba(8,78,87,0.96) 100%)',
    cardBorder: 'rgba(125, 238, 245, 0.32)',
    cardGlow: 'rgba(23, 201, 214, 0.26)',
    cardText: '#f6fbfb',
    cardMuted: 'rgba(235,246,246,0.76)',
    cardAccent: '#7eeff6',
    cardBadge: 'rgba(255,255,255,0.1)',
  },
  dialoncloud: {
    logoSrc: '/assets/product-logos/dialoncloud-logo-v2.png',
    logoWidth: 496,
    logoHeight: 96,
    logoTone: 'dark',
    cardSurface: 'linear-gradient(180deg, rgba(20,123,184,0.94) 0%, rgba(27,84,138,0.98) 100%)',
    cardBorder: 'rgba(150, 222, 255, 0.32)',
    cardGlow: 'rgba(85, 176, 255, 0.26)',
    cardText: '#f7fbff',
    cardMuted: 'rgba(235,245,255,0.78)',
    cardAccent: '#b8ebff',
    cardBadge: 'rgba(255,255,255,0.12)',
  },
  'portfolio-automation': {
    logoSrc: '/assets/product-logos/portfolioos-logo-v2.png',
    logoWidth: 508,
    logoHeight: 100,
    logoTone: 'dark',
    cardSurface: 'linear-gradient(180deg, rgba(34,198,112,0.94) 0%, rgba(24,162,92,0.98) 100%)',
    cardBorder: 'rgba(168, 255, 214, 0.3)',
    cardGlow: 'rgba(76, 234, 155, 0.24)',
    cardText: '#f8fffb',
    cardMuted: 'rgba(237,255,244,0.8)',
    cardAccent: '#d6ffe8',
    cardBadge: 'rgba(255,255,255,0.12)',
  },
};

export default function ProductStickyShowcase({ products }: ProductStickyShowcaseProps) {
  const items = useMemo(() => products.slice(0, 4), [products]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const activeIndex = hoveredIndex ?? 0;

  return (
    <section className="section product-orbit-section">
      <div className="wrap">
        <div className="product-orbit-track">
          <div className="product-orbit-layout">
            <div className="product-orbit-copy">
              <div className="chip chip-dark product-orbit-chip">
                <span className="chip-dot" />
                Our product
              </div>
              <h2 className="product-orbit-title">
                Proof of product thinking
                <span className="product-orbit-title-accent">designed, built, and operated by us.</span>
              </h2>
              <p className="product-orbit-lead">
                Four products we designed, built, and run ourselves. They keep us close to the full product lifecycle:
                planning, shipping, scaling, supporting, and improving real software.
              </p>

              <div className="product-orbit-actions">
                <Link href="/products" className="btn btn-tq product-orbit-primary">
                  All products <span className="arr" style={{ background: 'var(--ink)', color: 'var(--tq)' }}>→</span>
                </Link>
              </div>
            </div>

            <div className="product-orbit-stage">
              {items.map((product, index) => {
                const visual = PRODUCT_VISUALS[product.slug];
                const isActive = index === activeIndex;
                const cardStyle = {
                  '--product-card-surface': visual.cardSurface,
                  '--product-card-border': visual.cardBorder,
                  '--product-card-glow': visual.cardGlow,
                  '--product-card-text': visual.cardText,
                  '--product-card-muted': visual.cardMuted,
                  '--product-card-accent': visual.cardAccent,
                  '--product-card-badge': visual.cardBadge,
                } as CSSProperties;

                return (
                  <Link
                    key={product.slug}
                    href={`/products/${product.slug}`}
                    className={`product-orbit-card ${visual.logoTone === 'light' ? 'is-light' : 'is-dark'}${isActive ? ' is-active' : ''}`}
                    style={cardStyle}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onFocus={() => setHoveredIndex(index)}
                    onBlur={() => setHoveredIndex(null)}
                  >
                    <div className="product-orbit-card-top">
                      <div className="product-orbit-card-logo-shell">
                        <Image
                          src={visual.logoSrc}
                          alt=""
                          width={visual.logoWidth}
                          height={visual.logoHeight}
                          className="product-orbit-card-logo"
                        />
                      </div>
                      <span className="product-orbit-card-index">{String(index + 1).padStart(2, '0')}</span>
                    </div>

                    <div className="product-orbit-card-kind">{product.kind}</div>
                    <h3>{product.name}</h3>
                    <div className="product-orbit-card-tagline">{product.tagline}</div>
                    <p>{product.desc}</p>

                    <div className="product-orbit-card-footer">
                      <span className="product-orbit-card-cta">
                        Learn more <span className="icon-arrow" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
