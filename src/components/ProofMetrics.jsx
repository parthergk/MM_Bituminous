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

      {/* Editorial About Split (reference-matched portrait left, divider, statement + copy, right vertical rail) */}
      <div className="bg-[#F5F4F0]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="flex flex-col lg:flex-row items-stretch gap-10 lg:gap-0">
            {/* Left Rounded Portrait Photo */}
            <div className="lg:w-[37%] shrink-0 lg:pr-10">
              <img
                src="/images/highway-paving.jpg"
                alt="Freshly laid jet-black bituminous highway surface with articulated steel roller and civil engineers"
                className="w-full h-[340px] sm:h-[420px] lg:h-full lg:min-h-[480px] object-cover object-[42%_center] rounded-2xl"
              />
            </div>

            {/* Divider + Center-Right Editorial Copy */}
            <div className="lg:flex-1 lg:border-l lg:border-neutral-300/90 lg:pl-12 xl:pl-16 lg:pr-10 flex flex-col justify-start pt-1">
              <h2 className="font-display text-[clamp(1.75rem,2.95vw,2.65rem)] leading-[1.18] tracking-[-0.025em] font-medium text-[#6B7280] max-w-[650px]">
                Built for highway infrastructure that cannot afford batch variance.{' '}
                <span className="text-[#0E1116] font-semibold">
                  Every metric ton of {COMPANY.trademark}
                </span>{' '}
                is processed inside our automated Karnal facility for thermal stability, clean
                adhesion, and dependable field performance.
              </h2>

              <p className="mt-8 text-[14.5px] sm:text-[15.5px] leading-[1.72] text-[#7D8590] max-w-[520px]">
                From national expressways to PWD and PMGSY roadworks, contractors rely on our ISO
                9001 certified &amp; BIS approved plant on G.T. Road, Karnal for uniform batch
                consistency, calibrated lab verification, and dependable on-schedule tanker and
                drum dispatch across every season.
              </p>
            </div>

            {/* Far-Right Vertical Label Rail */}
            <div
              aria-hidden="true"
              className="hidden lg:flex flex-col items-center justify-start pt-2 gap-4 shrink-0 w-7"
            >
              <span className="w-px h-14 bg-neutral-300" />
              <span
                className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#525D6C] whitespace-nowrap flex items-center gap-2"
                style={{ writingMode: 'vertical-rl' }}
              >
                <span className="text-[#C41E22] font-semibold">×</span>
                <span>About</span>
              </span>
              <span className="w-px h-14 bg-neutral-300" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
