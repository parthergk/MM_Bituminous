import React from 'react';
import { Cpu, Leaf, Shield, Target } from 'lucide-react';
import { EXECUTION_PILLARS } from '../data/products';

const PILLAR_ICONS = [Target, Shield, Cpu, Leaf];

export function ExecutionStandards() {
  return (
    <section className="bg-[#EFEFEF] text-[#0E1116] pt-16 sm:pt-20 lg:pt-24 pb-20 sm:pb-24 lg:pb-28">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-2 h-2 bg-[#C41E22] inline-block shrink-0" />
              <span className="font-mono-tech text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] text-[#525D6C] font-medium">
                Execution Standards
              </span>
            </div>
            <h2 className="font-display font-medium text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08] tracking-[-0.025em] text-[#0E1116]">
              Built around highway dependability.
            </h2>
          </div>
          <p className="text-[14.5px] sm:text-[15px] leading-[1.65] text-[#525D6C] max-w-md">
            Guided by our vision to be the preferred strategic partner across India&apos;s highway
            development sector with value-engineered emulsions.
          </p>
        </div>

        {/* Open hairline-topped architectural columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-9">
          {EXECUTION_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] || Shield;
            const featured = idx === 1;
            return (
              <div
                key={pillar.number}
                className={`pt-6 border-t-2 flex flex-col justify-between transition-colors ${
                  featured ? 'border-[#C41E22]' : 'border-[#0E1116]/25 hover:border-[#0E1116]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon
                    size={18}
                    className={featured ? 'text-[#C41E22]' : 'text-[#0E1116]/75'}
                  />
                  <span
                    className={`font-mono-tech text-[11px] font-semibold tracking-[0.12em] ${
                      featured ? 'text-[#C41E22]' : 'text-[#525D6C]'
                    }`}
                  >
                    {pillar.number}
                  </span>
                </div>

                <div className="mt-8">
                  <h3 className="font-display font-medium text-[18px] sm:text-[19px] leading-snug text-[#0E1116]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.68] text-[#525D6C]">
                    {pillar.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
