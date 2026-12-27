'use client';

import React, { useState } from 'react';
import { ArrowRight, Cpu, Leaf, Shield, Target } from 'lucide-react';
import { EXECUTION_PILLARS, SUPPLY_STEPS } from '../data/products';

const PILLAR_ICONS = [Target, Shield, Cpu, Leaf];

export function ProcessPillars({ onOpenQuote }) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="bg-[#EFEFEF] text-[#0E1116] py-20 sm:py-26">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        {/* Execution Pillars Grid */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C41E22] font-semibold">
              Execution Standards
            </div>
            <h2 className="mt-2 font-display font-semibold text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.12] tracking-[-0.025em] text-[#0E1116]">
              Built around highway dependability.
            </h2>
          </div>
          <p className="text-[14.5px] text-[#525D6C] max-w-md">
            Guided by our vision to be the preferred strategic partner across India&apos;s highway
            development sector with value-engineered emulsions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {EXECUTION_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] || Shield;
            const featured = idx === 1;
            return (
              <div
                key={pillar.number}
                className={`p-7 border transition-colors flex flex-col justify-between min-h-[250px] ${
                  featured
                    ? 'bg-[#0E1116] text-white border-[#0E1116]'
                    : 'bg-[#E4E5E7] text-[#0E1116] border-neutral-300/80 hover:border-[#0E1116]/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`w-10 h-10 flex items-center justify-center ${
                      featured ? 'bg-white/15 text-[#C41E22]' : 'bg-[#0E1116]/8 text-[#0E1116]'
                    }`}
                  >
                    <Icon size={19} />
                  </div>
                  <span
                    className={`font-mono-tech text-[11px] ${
                      featured ? 'text-white/55' : 'text-[#525D6C]'
                    }`}
                  >
                    {pillar.number}
                  </span>
                </div>

                <div className="mt-10">
                  <h3
                    className={`font-display font-semibold text-[18px] leading-snug ${
                      featured ? 'text-white' : 'text-[#0E1116]'
                    }`}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-[13.5px] leading-relaxed ${
                      featured ? 'text-white/80' : 'text-[#525D6C]'
                    }`}
                  >
                    {pillar.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Option A: Horizontal 4-Stage Engineering Pipeline */}
        <div className="mt-22 pt-16 border-t border-neutral-300/70">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-2 h-2 bg-[#C41E22] inline-block shrink-0" />
                <span className="font-mono-tech text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-[#525D6C] font-medium">
                  Supply Workflow
                </span>
              </div>
              <h2 className="font-display font-semibold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.025em] text-[#0E1116]">
                From tender spec to site dispatch.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="group inline-flex items-center gap-2.5 pb-1.5 border-b border-[#0E1116]/30 hover:border-[#C41E22] text-[13px] font-semibold text-[#0E1116] hover:text-[#C41E22] transition-colors cursor-pointer shrink-0 self-start md:self-auto"
            >
              <span>Schedule Dispatch Inquiry</span>
              <ArrowRight
                size={15}
                className="text-[#C41E22] group-hover:translate-x-1 transition-transform"
              />
            </button>
          </div>

          <div className="relative">
            {/* Continuous horizontal hairline track on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-[11px] inset-x-0 h-px bg-neutral-300"
            >
              <div
                style={{ width: `${(activeStep / (SUPPLY_STEPS.length - 1)) * 100}%` }}
                className="h-[2px] bg-[#C41E22] -mt-[0.5px] transition-all duration-300 ease-out"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
              {SUPPLY_STEPS.map((item, idx) => {
                const isReached = idx <= activeStep;
                const isActive = idx === activeStep;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onMouseEnter={() => setActiveStep(idx)}
                    onClick={() => setActiveStep(idx)}
                    className="group text-left flex flex-col cursor-pointer focus:outline-none"
                  >
                    {/* Node marker + stage code */}
                    <div className="flex items-center gap-3 mb-7">
                      <span
                        className={`relative z-10 w-6 h-6 flex items-center justify-center border transition-all duration-200 ${
                          isActive
                            ? 'bg-[#C41E22] border-[#C41E22]'
                            : isReached
                            ? 'bg-[#0E1116] border-[#0E1116]'
                            : 'bg-[#EFEFEF] border-neutral-400 group-hover:border-[#0E1116]'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 transition-colors ${
                            isActive || isReached ? 'bg-[#EFEFEF]' : 'bg-neutral-400'
                          }`}
                        />
                      </span>
                      <span
                        className={`font-mono-tech text-[10.5px] uppercase tracking-[0.16em] transition-colors ${
                          isActive ? 'text-[#C41E22] font-semibold' : 'text-[#525D6C]'
                        }`}
                      >
                        Stage {item.step}
                      </span>
                    </div>

                    {/* Oversized quiet numeral */}
                    <div
                      className={`font-display font-semibold text-[clamp(2.2rem,3.4vw,3.1rem)] leading-none tracking-[-0.04em] transition-colors duration-200 ${
                        isActive ? 'text-[#0E1116]' : 'text-[#0E1116]/20 group-hover:text-[#0E1116]/55'
                      }`}
                    >
                      {item.step}
                    </div>

                    <h3
                      className={`mt-4 font-display font-semibold text-[18px] leading-snug transition-colors ${
                        isActive ? 'text-[#0E1116]' : 'text-[#0E1116]/75 group-hover:text-[#0E1116]'
                      }`}
                    >
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#525D6C] max-w-[280px]">
                      {item.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
