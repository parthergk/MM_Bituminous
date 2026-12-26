import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { COMPANY } from '../data/products';

export function HeroMovara({ onOpenQuote }) {
  return (
    <section
      id="top"
      className="relative min-h-[92vh] w-full bg-[#0E1116] text-white overflow-hidden flex flex-col justify-between pt-24 pb-10 sm:pb-14"
    >
      {/* Background moody tanker photography */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-tanker.jpg"
          alt="Crimson-red bulk bitumen emulsion tanker inside dark architectural concrete bay"
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        {/* Top dark bar scrim */}
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#0E1116]/90 via-[#0E1116]/45 to-transparent" />
        {/* Bottom asphalt scrim for sharp headline legibility */}
        <div className="absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-[#0E1116] via-[#0E1116]/85 to-transparent" />
        {/* Subtle side vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E1116]/65 via-transparent to-[#0E1116]/55" />
        {/* Subtle asphalt grain */}
        <div className="absolute inset-0 asphalt-grain opacity-70 pointer-events-none" />
      </div>

      {/* Giant subtle architectural watermark flanking the upper concrete wall */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-[14%] sm:top-[16%] flex justify-center overflow-hidden px-4"
      >
        <span className="font-display font-bold uppercase tracking-[0.14em] text-white/[0.06] text-[clamp(3.6rem,13vw,12rem)] leading-none whitespace-nowrap">
          MM EMULSION
        </span>
      </div>

      {/* Top spacer & minimal left metadata rail */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 pt-4 sm:pt-6 flex items-center justify-between">
        <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-[#0E1116]/65 border border-white/15 backdrop-blur-xs">
          <span className="w-2 h-2 bg-[#F2B705]" />
          <span className="font-mono-tech text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] text-white/85">
            Karnal, Haryana · 100+ MT/Day Plant
          </span>
        </div>

        <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 bg-[#0E1116]/65 border border-white/15 backdrop-blur-xs font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-white/75">
          <span>IS 8887:2017 / 2018</span>
          <span className="text-white/30">·</span>
          <span className="text-[#F2B705]">BIS Approved</span>
        </div>
      </div>

      {/* Bottom Movara-inspired split headline & CTA row */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 mt-auto pt-44 sm:pt-56">
        {/* Hairline yellow-to-transparent highway accent */}
        <div className="flex items-center gap-3 mb-5 animate-fade-up">
          <span className="w-2.5 h-2.5 bg-[#C41E22] inline-block shrink-0" />
          <span className="font-mono-tech text-[11px] sm:text-[12px] uppercase tracking-[0.18em] text-white/75">
            {COMPANY.certifications}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7 animate-fade-up">
            <h1 className="font-display font-semibold text-white text-[clamp(2.5rem,5.4vw,4.65rem)] leading-[1.03] tracking-[-0.03em]">
              Emulsions built to
              <br />
              carry the highway.
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pb-1 animate-fade-up-delay-1">
            <p className="text-[14.5px] sm:text-[15.5px] leading-[1.6] text-white/75 max-w-[440px]">
              Automated computerized emulsification delivering uniform PMB, RS-1, SS-1, MS, and
              Cold Mix bitumen emulsions for national highways, PWD, and PMGSY projects.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-white/15 pt-5">
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="group inline-flex items-center gap-3 text-[13.5px] font-semibold tracking-[0.04em] text-white hover:text-[#F2B705] transition-colors cursor-pointer"
              >
                <span>Request a Quote</span>
                <ArrowRight
                  size={16}
                  className="text-[#C41E22] group-hover:translate-x-1 transition-transform"
                />
              </button>

              <a
                href={COMPANY.brochurePath}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[13px] font-medium text-white/65 hover:text-white transition-colors"
              >
                <Download size={14} />
                <span>Product Brochure (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
