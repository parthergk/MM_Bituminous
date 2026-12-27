'use client';

import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { COMPANY } from '../data/products';

export function HeroMovara({ onOpenQuote }) {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const watermarkRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let rafId = null;

    const updateParallax = () => {
      const section = sectionRef.current;
      if (!section) return;

      const scrollY = window.scrollY;
      const height = section.offsetHeight || window.innerHeight;

      if (scrollY <= height + 120) {
        const clamped = Math.max(0, Math.min(scrollY, height));
        const progress = clamped / height;

        // Background tanker lags behind content at ~0.38x speed with a slight zoom
        if (bgRef.current) {
          const bgOffset = clamped * 0.38;
          const bgScale = 1.06 + progress * 0.04;
          bgRef.current.style.transform = `translate3d(0, ${bgOffset}px, 0) scale(${bgScale})`;
        }

        // Architectural watermark sits on an intermediate depth plane (~0.2x)
        if (watermarkRef.current) {
          const wmOffset = clamped * 0.2;
          watermarkRef.current.style.transform = `translate3d(0, ${wmOffset}px, 0)`;
        }
      }
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative min-h-screen w-full bg-[#0E1116] text-white overflow-hidden flex flex-col justify-between pt-20 pb-7 sm:pb-9"
    >
      {/* Background moody tanker photography (parallax layer) */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={bgRef}
          src="/images/hero-tanker.png"
          alt="Crimson-red bulk bitumen emulsion tanker inside dark architectural concrete bay"
          className="absolute inset-x-0 -top-[6%] w-full h-[112%] object-cover object-center will-change-transform scale-[1.06]"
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

      {/* Giant subtle architectural watermark flanking the upper concrete wall (mid parallax plane) */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-[15%] sm:top-[17%] flex justify-center overflow-hidden px-4 will-change-transform"
      >
        <span className="font-display font-bold uppercase tracking-[0.16em] text-white/[0.065] text-[clamp(3.2rem,10.5vw,9.2rem)] leading-none whitespace-nowrap">
          MM EMULSION
        </span>
      </div>

      {/* Slightly above-center right metadata badge */}
      <div className="pointer-events-none absolute inset-x-0 top-[42%] -translate-y-1/2 z-10 w-full px-3 sm:px-6 lg:px-8">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 flex items-center justify-end">
          <div className="pointer-events-auto inline-flex items-center gap-2 px-3 py-1.5 bg-[#0E1116]/70 border border-white/15 backdrop-blur-xs">
            <span className="w-1.5 h-1.5 bg-[#C41E22]" />
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.15em] text-white/85">
              Karnal, Haryana · 100+ MT/Day Plant
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Movara-inspired split headline & CTA row */}
      <div className="relative z-10 w-full px-3 sm:px-6 lg:px-8 mt-auto pt-36 sm:pt-48">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6">
          {/* Eyebrow */}
          <div className="flex items-center gap-2.5 mb-3.5 animate-fade-up">
            <span className="w-2 h-2 bg-[#C41E22] inline-block shrink-0" />
            <span className="font-mono-tech text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-white/80">
              {COMPANY.certifications}
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-12">
            <div className="animate-fade-up">
              <h1 className="font-display font-semibold text-white text-[clamp(2.25rem,4.15vw,3.875rem)] leading-[1.04] tracking-[-0.03em]">
                <span className="block sm:whitespace-nowrap">Bitumen emulsions built</span>
                <span className="block sm:whitespace-nowrap">to keep highways moving.</span>
              </h1>
            </div>

            <div className="w-full max-w-[410px] lg:ml-auto lg:pb-0.5 animate-fade-up-delay-1">
              <p className="text-[13.5px] sm:text-[14px] leading-[1.6] text-[#D4D8DF]">
                Automated computerized emulsification delivering uniform PMB, RS-1, SS-1, MS, and
                Cold Mix bitumen emulsions for national highways, PWD, and PMGSY projects.
              </p>

              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => onOpenQuote()}
                  className="group w-full flex items-center justify-between pb-2.5 border-b border-white/25 hover:border-white/60 text-[13.5px] font-medium tracking-[0.02em] text-white transition-colors cursor-pointer"
                >
                  <span>Request a Quote</span>
                  <ArrowRight
                    size={15}
                    className="text-[#C41E22] group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
