'use client';

import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { COMPANY } from '../data/products';

export function HeroMovara({ onOpenQuote }) {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);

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
      className="relative min-h-[100svh] w-full bg-[#0E1116] text-white overflow-hidden flex flex-col justify-between pt-24 lg:pt-20 pb-7 sm:pb-9"
    >
      {/* Background moody tanker photography (parallax layer — full bleed on ALL screens) */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={bgRef}
          src="/images/hero-tanker.png"
          alt="Crimson-red bulk bitumen emulsion tanker inside architectural concrete bay"
          className="absolute inset-x-0 -top-[6%] w-full h-[112%] object-cover object-center will-change-transform scale-[1.06]"
        />
        {/* Minimal top bar scrim */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0E1116]/75 to-transparent" />
        {/* Focused bottom asphalt scrim for sharp headline, subtitle & CTA legibility */}
        <div className="absolute inset-x-0 bottom-0 h-[52%] lg:h-[42%] bg-gradient-to-t from-[#0E1116] via-[#0E1116]/82 to-transparent" />
      </div>

      {/* Unified bottom-anchored layout across mobile, tablet, and desktop */}
      <div className="relative z-10 w-full mt-auto pt-24 sm:pt-44 px-3 sm:px-6 lg:px-8">
        <div className="max-w-[1380px] w-full mx-auto">
          {/* Eyebrow */}
          <div className="flex items-center gap-2.5 mb-3 animate-fade-up">
            <span className="w-2 h-2 bg-[#C41E22] inline-block shrink-0" />
            <span className="font-mono-tech text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] sm:tracking-[0.16em] text-white/85">
              {COMPANY.certifications}
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 sm:gap-8 lg:gap-12">
            <div className="animate-fade-up">
              <h1 className="font-display font-medium text-white text-[clamp(2.15rem,5vw,4.75rem)] leading-[1.03] tracking-[-0.03em]">
                <span className="block sm:whitespace-nowrap">BITUMEN THAT KEEPS</span>
                <span className="block sm:whitespace-nowrap">HIGHWAYS MOVING.</span>
              </h1>
            </div>

            <div className="w-full max-w-[360px] lg:ml-auto lg:pb-1 animate-fade-up-delay-1">
              <p className="text-[13px] sm:text-[13.5px] leading-[1.58] text-[#D4D8DF]/90">
                From highway paving to remote cold-mix roads, MM Emulsion delivers consistent
                IS 8887 grades with on-time dispatch from Karnal.
              </p>

              <div className="mt-4 sm:mt-5">
                <button
                  type="button"
                  onClick={() => onOpenQuote()}
                  className="group w-full flex items-center justify-between pb-2.5 border-b border-white/25 hover:border-white/60 text-[13px] font-medium tracking-[0.02em] text-white transition-colors cursor-pointer"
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
