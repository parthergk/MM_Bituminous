import React from 'react';
import { COMPANY, PROOF_METRICS } from '../data/products';

export function ProofMetrics() {
  return (
    <section id="about" className="bg-white text-[#11151C] border-b border-neutral-200">
      {/* Roofora-inspired oversized KPI proof strip */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.05fr_1.05fr_1.4fr_0.75fr] divide-y sm:divide-y-0 lg:divide-x divide-neutral-200 border-b border-neutral-200">
          {PROOF_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-8 sm:py-11 ${
                idx === 0
                  ? 'lg:pr-8'
                  : idx === PROOF_METRICS.length - 1
                  ? 'lg:pl-8'
                  : 'lg:px-8'
              } ${idx % 2 === 1 ? 'sm:pl-8 lg:pl-8' : 'sm:pr-8'}`}
            >
              <div className="flex items-baseline gap-2 flex-nowrap">
                <span className="font-display font-semibold tracking-[-0.03em] text-[#0E1116] text-[clamp(1.85rem,2.85vw,2.95rem)] leading-none whitespace-nowrap">
                  {metric.value}
                </span>
                <span className="font-mono-tech text-[10.5px] font-semibold tracking-[0.14em] text-[#C41E22] uppercase whitespace-nowrap">
                  {metric.unit}
                </span>
              </div>
              <p className="mt-3 text-[13.5px] font-semibold text-[#11151C]">{metric.label}</p>
              <p className="mt-0.5 text-[12.5px] text-[#525D6C]">{metric.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Editorial About Split */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-18 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-stretch">
          {/* Left clean image (keeps sharp radius as before) */}
          <div className="lg:col-span-5 lg:pr-12 flex items-center">
            <div className="w-full overflow-hidden bg-[#0E1116]">
              <img
                src="/images/highway-paving.jpg"
                alt="Freshly laid jet-black bituminous highway surface with articulated steel roller and civil engineers"
                className="w-full aspect-[4/3] lg:aspect-[5/4] object-cover object-center"
              />
            </div>
          </div>

          {/* Right editorial column with hairline divider & vertical rail */}
          <div className="lg:col-span-7 lg:pl-14 lg:border-l border-neutral-200 flex items-center justify-between gap-8 lg:gap-12">
            <div className="max-w-[600px]">
              <h2 className="font-display text-[clamp(1.65rem,2.75vw,2.5rem)] leading-[1.22] tracking-[-0.02em] font-medium text-[#525D6C]">
                Built for highway infrastructure that cannot afford batch variance.{' '}
                <span className="text-[#0E1116] font-semibold">
                  Every metric ton of {COMPANY.trademark}
                </span>{' '}
                is processed inside our automated Karnal facility for thermal stability, clean
                adhesion, and dependable field performance.
              </h2>

              <p className="mt-7 text-[14.5px] sm:text-[15.5px] leading-[1.72] text-[#7A8494] max-w-[520px]">
                Formulated under strict ISO 9001 and BIS IS 8887 norms, our computerized plant on
                G.T. Road delivers consistent 100+ MT/day output. From national highway paving to
                PWD and PMGSY works, every load is lab-verified for reliable bonding on day one
                and durability years later.
              </p>
            </div>

            {/* Subtle vertical section rail matching reference layout */}
            <div
              aria-hidden="true"
              className="hidden sm:flex flex-col items-center gap-4 shrink-0 self-start pt-1 select-none"
            >
              <span className="w-px h-10 bg-neutral-300" />
              <span
                className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.26em] text-[#0B3C78]"
                style={{ writingMode: 'vertical-rl' }}
              >
                <span className="text-[#C41E22] mb-2 inline-block">×</span>
                ABOUT
              </span>
              <span className="w-px h-10 bg-neutral-300" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
