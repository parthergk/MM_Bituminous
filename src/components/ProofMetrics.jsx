import React from 'react';
import { ShieldCheck } from 'lucide-react';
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#0B3C78] mb-5">
              <span className="w-6 h-[2px] bg-[#C41E22]" />
              <span>About MM Bituminous Products</span>
            </div>

            <h2 className="font-display text-[clamp(1.65rem,2.9vw,2.65rem)] leading-[1.2] tracking-[-0.02em] font-medium text-[#525D6C]">
              Built for highway infrastructure that cannot afford batch variance.{' '}
              <span className="text-[#0E1116] font-semibold">
                Every metric ton of {COMPANY.trademark}
              </span>{' '}
              is processed inside our automated Karnal facility for thermal stability, clean
              adhesion, and dependable field performance.
            </h2>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3 pr-6 sm:border-r border-neutral-200">
                <img
                  src="/images/real-lab/brochure-img-2.jpg"
                  alt="Official MM Bituminous Products emblem"
                  className="w-16 h-16 object-contain mix-blend-multiply"
                />
                <div className="text-[12.5px] leading-snug">
                  <div className="font-semibold text-[#0B3C78]">{COMPANY.tagline}</div>
                  <div className="text-[#525D6C] font-mono-tech text-[11px] uppercase tracking-[0.08em] mt-0.5">
                    Registered Trademark
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-2.5 text-[13px] font-medium text-[#11151C]">
                <ShieldCheck size={18} className="text-[#C41E22] shrink-0" />
                <span>Preferred supplier for highway, PWD &amp; PMGSY contractors</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden bg-[#0E1116]">
              <img
                src="/images/highway-paving.jpg"
                alt="Freshly laid jet-black bituminous highway surface with articulated steel roller and civil engineers"
                className="w-full aspect-[4/3] object-cover object-center"
              />
              {/* Clean architectural floating stat tile (restrained version of Roofora badge) */}
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm border-l-4 border-[#F2B705] px-4 py-3 shadow-lg">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#525D6C]">
                  Daily Capacity
                </div>
                <div className="font-display text-2xl font-bold text-[#0E1116] leading-tight">
                  100+ MT
                </div>
              </div>
            </div>
            <p className="mt-3 font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#525D6C] text-right">
              G.T Road, Garhi Multan · Karnal (HR)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
