'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { COMPANY, EMULSION_PRODUCTS } from '../data/products';

const GRADE_IMAGES = {
  pmb: '/images/highway-paving.jpg',
  'rs-1': '/images/hero-tanker.png',
  'ss-1': '/images/emulsion-drums.jpg',
  ms: '/images/lab-precision.jpg',
  'cold-mix': '/images/highway-paving.jpg',
};

export function ProductSpecs() {
  const [activeId, setActiveId] = useState(EMULSION_PRODUCTS[0].id);
  const activeProduct =
    EMULSION_PRODUCTS.find((p) => p.id === activeId) || EMULSION_PRODUCTS[0];

  return (
    <section
      id="products"
      className="relative bg-[#0E1116] text-white py-20 sm:py-28 border-b border-white/10 overflow-hidden"
    >
      {/* Subtle asphalt grain matching Hero */}
      <div className="absolute inset-0 asphalt-grain opacity-60 pointer-events-none" />

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8">
        {/* Title-only editorial header (matching Hero eyebrow & no subtitle) */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-2.5 mb-3.5">
            <span className="w-2 h-2 bg-[#C41E22] inline-block shrink-0" />
            <span className="font-mono-tech text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-white/70">
              Emulsion Portfolio
            </span>
          </div>
          <h2 className="font-display font-semibold text-white text-[clamp(1.9rem,3.1vw,2.75rem)] leading-[1.08] tracking-[-0.025em] max-w-[680px]">
            The right emulsion for every pavement layer.
          </h2>
        </div>

        {/* Asymmetric editorial split matching About section's divider + vertical rail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-stretch">
          {/* Left: sharp-cornered industrial visual synced to hovered grade */}
          <div className="lg:col-span-5 lg:pr-12 flex flex-col justify-between">
            <div className="relative w-full overflow-hidden bg-[#14181F] aspect-[4/3]">
              <img
                key={activeProduct.id}
                src={GRADE_IMAGES[activeProduct.id] || '/images/emulsion-drums.jpg'}
                alt={`${activeProduct.name} — ${activeProduct.category}`}
                className="w-full h-full object-cover object-center transition-opacity duration-300"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0E1116]/90 via-[#0E1116]/45 to-transparent" />

              {/* Crisp minimal spec strip anchored along bottom edge */}
              <div className="absolute inset-x-0 bottom-0 px-5 py-4 flex items-end justify-between gap-4">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-white/60">
                    {activeProduct.standard}
                  </div>
                  <div className="font-display font-semibold text-[18px] text-white leading-tight mt-0.5">
                    {activeProduct.name}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display font-semibold text-[17px] text-[#F2B705] leading-tight">
                    {activeProduct.keyHighlight.value}
                  </div>
                  <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-white/60 mt-0.5">
                    {activeProduct.keyHighlight.label}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4 text-[12px] text-white/50">
              <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em]">
                Bulk Tankers · 200L Steel Drums
              </span>
              <a
                href={COMPANY.brochurePath}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-white/75 hover:text-[#F2B705] transition-colors shrink-0"
              >
                <Download size={13} />
                <span>Brochure PDF</span>
              </a>
            </div>
          </div>

          {/* Right: minimalist muted-to-white hairline index + vertical rail */}
          <div className="lg:col-span-7 lg:pl-12 lg:border-l border-white/10 flex items-stretch justify-between gap-8 lg:gap-12">
            <div className="w-full flex flex-col justify-between">
              <div className="border-y border-white/12 divide-y divide-white/12">
                {EMULSION_PRODUCTS.map((item) => {
                  const active = item.id === activeId;
                  return (
                    <Link
                      key={item.id}
                      href={`/products/${item.id}`}
                      onMouseEnter={() => setActiveId(item.id)}
                      onFocus={() => setActiveId(item.id)}
                      className="group flex items-center justify-between gap-4 py-5 sm:py-6 transition-colors"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                        <span
                          className={`font-mono-tech text-[11px] font-semibold tracking-[0.14em] transition-colors shrink-0 ${
                            active ? 'text-[#C41E22]' : 'text-white/35'
                          }`}
                        >
                          {item.code}
                        </span>
                        <div className="min-w-0">
                          <h3
                            className={`font-display font-medium text-[clamp(1.3rem,2.1vw,1.85rem)] leading-tight tracking-[-0.02em] transition-colors truncate ${
                              active ? 'text-white' : 'text-white/45 group-hover:text-white'
                            }`}
                          >
                            {item.name}
                          </h3>
                          <p
                            className={`mt-1 text-[12px] tracking-[0.01em] transition-colors truncate ${
                              active ? 'text-white/65' : 'text-white/30'
                            }`}
                          >
                            {item.category}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-5 shrink-0">
                        <span
                          className={`hidden sm:inline font-mono-tech text-[10.5px] uppercase tracking-[0.14em] transition-colors ${
                            active ? 'text-white/75' : 'text-white/30'
                          }`}
                        >
                          {item.standard}
                        </span>
                        <ArrowRight
                          size={16}
                          className={`transition-all duration-200 ${
                            active
                              ? 'text-[#C41E22] translate-x-1'
                              : 'text-white/25 group-hover:text-[#C41E22] group-hover:translate-x-1'
                          }`}
                        />
                      </div>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between text-[12.5px]">
                <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-white/45">
                  Select any grade to view full BIS specification sheet
                </span>
                <Link
                  href={`/products/${activeProduct.id}`}
                  className="hidden sm:inline-flex items-center gap-2 text-white/85 hover:text-[#F2B705] transition-colors font-medium shrink-0"
                >
                  <span>Open {activeProduct.shortName}</span>
                  <ArrowRight size={14} className="text-[#C41E22]" />
                </Link>
              </div>
            </div>

            {/* Subtle vertical section rail matching About section */}
            <div
              aria-hidden="true"
              className="hidden sm:flex flex-col items-center gap-4 shrink-0 self-start pt-1 select-none"
            >
              <span className="w-px h-10 bg-white/20" />
              <span
                className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.26em] text-white/65"
                style={{ writingMode: 'vertical-rl' }}
              >
                <span className="text-[#C41E22] mb-2 inline-block">×</span>
                PRODUCTS
              </span>
              <span className="w-px h-10 bg-white/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
