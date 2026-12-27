'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Cpu, Leaf, Shield, Target } from 'lucide-react';
import { EXECUTION_PILLARS, SUPPLY_STEPS } from '../data/products';

const PILLAR_ICONS = [Target, Shield, Cpu, Leaf];

export function ProcessPillars({ onOpenQuote }) {
  const [activeStep, setActiveStep] = useState(0);
  const current = SUPPLY_STEPS[activeStep];

  return (
    <section id="process" className="bg-[#EFEFEF] text-[#0E1116] py-20 sm:py-26">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        {/* Execution Pillars Grid (Roofora 4-card rhythm adapted to MM Navy) */}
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
                      featured ? 'text-white/55' : 'text-[#8490A0]'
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

        {/* Interactive 4-Step Supply Timeline (Roofora "From First Inspection to Final Detail" adapted for B2B Bulk Dispatch) */}
        <div className="mt-22 pt-16 border-t border-neutral-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C41E22] font-semibold">
                Supply Workflow
              </div>
              <h2 className="mt-2 font-display font-semibold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] tracking-[-0.025em] text-[#0E1116]">
                From tender spec to site dispatch.
              </h2>

              <div className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
                {SUPPLY_STEPS.map((item, idx) => {
                  const active = idx === activeStep;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`w-full text-left py-4 px-2 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                        active ? 'text-[#0E1116]' : 'text-[#525D6C] hover:text-[#0E1116]'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`font-mono-tech text-[11px] font-semibold px-2 py-0.5 ${
                            active
                              ? 'bg-[#C41E22] text-white'
                              : 'bg-neutral-100 text-[#525D6C]'
                          }`}
                        >
                          {item.step}
                        </span>
                        <span className="font-display font-semibold text-[15.5px]">
                          {item.title}
                        </span>
                      </div>
                      <ArrowRight
                        size={15}
                        className={`shrink-0 transition-transform ${
                          active ? 'text-[#C41E22] translate-x-0.5' : 'opacity-30'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="mt-8 inline-flex items-center gap-2.5 px-6 py-3 bg-[#0E1116] text-white text-[12.5px] font-semibold uppercase tracking-[0.07em] hover:bg-[#C41E22] transition-colors cursor-pointer"
              >
                <span>Schedule Dispatch Inquiry</span>
                <ArrowRight size={15} />
              </button>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#E4E5E7] border border-neutral-300/80 overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-12">
                  <div className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between min-h-[280px]">
                    <div>
                      <div className="inline-flex items-center gap-2 font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-[#0E1116] font-semibold">
                        <CheckCircle2 size={14} className="text-[#C41E22]" />
                        <span>Stage {current.step} of 04</span>
                      </div>
                      <h3 className="mt-4 font-display font-semibold text-2xl text-[#0E1116] leading-snug">
                        {current.title}
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-[1.68] text-[#525D6C]">
                        {current.detail}
                      </p>
                    </div>

                    <div className="mt-8 pt-4 border-t border-neutral-200 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#525D6C]">
                      MM Bituminous · Automated Processing
                    </div>
                  </div>

                  <div className="md:col-span-6 bg-[#0E1116] min-h-[260px]">
                    <img
                      src={
                        activeStep % 2 === 0
                          ? '/images/highway-paving.jpg'
                          : '/images/emulsion-drums.jpg'
                      }
                      alt={current.title}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
