'use client';

import React from 'react';

const DISPATCH_HIGHLIGHTS = [
  { value: '100+ MT', label: 'Daily Plant Output' },
  { value: 'Bulk & 200L', label: 'Tankers & Drums' },
  { value: 'IS 8887', label: 'Certified Lots' },
];

export function DispatchBanner() {
  return (
    <section
      aria-label="Highway Paving & Dispatch Reach"
      className="relative w-full min-h-[460px] sm:min-h-[500px] lg:min-h-[560px] bg-[#0A0C0F] text-white overflow-hidden flex flex-col justify-between"
    >
      {/* Full-bleed horizontal industrial visual */}
      <img
        src="/images/dispatch-1.webp"
        alt="Freshly paved multi-lane Indian expressway curving through shadowed hills at dusk with vehicle light trails"
        className="absolute inset-0 w-full h-full object-cover object-[62%_center] sm:object-center"
      />

      {/* Directional dark scrims tuned for top-left headline and bottom-right stats */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0A0C0F]/85 via-[#0A0C0F]/20 to-[#0A0C0F]/88"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0A0C0F]/70 via-[#0A0C0F]/15 to-[#0A0C0F]/35 sm:from-[#0A0C0F]/75 sm:to-[#0A0C0F]/45"
      />

      {/* Top-left overlaid title */}
      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-5 sm:px-8 pt-9 sm:pt-14 lg:pt-16">
        <h2 className="font-display font-medium text-[clamp(1.65rem,3vw,2.5rem)] leading-[1.08] tracking-[-0.025em] text-white max-w-2xl">
          Built for Indian highways.
          <br />
          Ready at every site.
        </h2>
        <p className="mt-2.5 sm:mt-3 text-[13.5px] sm:text-[15.5px] leading-[1.55] text-white/75 max-w-[300px] sm:max-w-xl">
          Direct dispatch from our Karnal plant across North India.
        </p>
      </div>

      {/* Bottom-right quiet hairline-separated dispatch figures */}
      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-5 sm:px-8 pb-8 sm:pb-12 lg:pb-14 flex justify-start lg:justify-end">
        <div className="w-full sm:w-auto grid grid-cols-3 sm:flex sm:flex-nowrap items-start gap-3 sm:gap-8 pt-4 sm:pt-5 lg:pt-0 border-t lg:border-t-0 lg:border-l border-white/20 lg:pl-8 shrink-0">
          {DISPATCH_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="min-w-0">
              <div className="font-display font-semibold text-[15px] sm:text-[22px] leading-none tracking-[-0.02em] text-white whitespace-nowrap">
                {item.value}
              </div>
              <div className="mt-1.5 sm:mt-2 font-mono-tech text-[8.5px] sm:text-[10px] leading-[1.35] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-white/65">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
