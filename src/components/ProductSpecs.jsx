'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { EMULSION_PRODUCTS } from '../data/products';

const GRADE_MEDIA = {
  pmb: { src: '/images/highway-paving.jpg', position: 'object-center' },
  'rs-1': { src: '/images/hero-tanker.png', position: 'object-center' },
  'ss-1': { src: '/images/emulsion-drums.jpg', position: 'object-center' },
  ms: { src: '/images/lab-precision.jpg', position: 'object-center' },
  'cold-mix': { src: '/images/highway-paving.jpg', position: 'object-right' },
};

const DESKTOP_ROW_HEIGHT = 112;
const MOBILE_ROW_HEIGHT = 84;
const TOTAL_ITEMS = EMULSION_PRODUCTS.length;

export function ProductSpecs() {
  const trackRef = useRef(null);
  const listInnerRef = useRef(null);
  const progressBarDesktopRef = useRef(null);
  const progressBarMobileRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let rafId = null;

    const updateScroll = () => {
      const track = trackRef.current;
      if (!track) {
        rafId = null;
        return;
      }

      const rect = track.getBoundingClientRect();
      const scrollableDistance = track.offsetHeight - window.innerHeight;

      if (scrollableDistance <= 0) {
        rafId = null;
        return;
      }

      const rawProgress = -rect.top / scrollableDistance;
      const progress = Math.max(0, Math.min(1, rawProgress));
      const isDesktop = window.innerWidth >= 1024;
      const rowHeight = isDesktop ? DESKTOP_ROW_HEIGHT : MOBILE_ROW_HEIGHT;

      // Translate the list up so the active product locks cleanly at the top slot on ALL screens
      const maxTranslate = (TOTAL_ITEMS - 1) * rowHeight;
      const translateY = progress * maxTranslate;

      if (listInnerRef.current) {
        listInnerRef.current.style.transform = `translate3d(0, -${translateY}px, 0)`;
      }

      if (progressBarDesktopRef.current) {
        progressBarDesktopRef.current.style.transform = `scaleY(${Math.max(0.08, progress)})`;
      }

      if (progressBarMobileRef.current) {
        progressBarMobileRef.current.style.transform = `scaleX(${Math.max(0.08, progress)})`;
      }

      // Snap active product index based on which item sits at the top slot
      const nextIndex = Math.min(
        TOTAL_ITEMS - 1,
        Math.max(0, Math.floor(progress * (TOTAL_ITEMS - 1) + 0.35))
      );

      if (nextIndex !== activeIndexRef.current) {
        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }

      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const activeProduct = EMULSION_PRODUCTS[activeIndex] || EMULSION_PRODUCTS[0];

  return (
    <section
      id="products"
      ref={trackRef}
      className="relative bg-[#0E1116] text-white border-b border-white/10 h-[300svh] lg:h-[340vh]"
    >
      {/* Sticky full-viewport frame on ALL screen sizes (uses svh for mobile bar stability) */}
      <div className="sticky top-0 h-[100svh] flex flex-col justify-center overflow-hidden pt-16 pb-6 lg:py-20">
        {/* Subtle asphalt grain matching Hero */}
        <div className="absolute inset-0 asphalt-grain opacity-60 pointer-events-none" />

        <div className="relative z-10 w-full max-w-[1380px] mx-auto px-5 sm:px-8">
          {/* Title-only editorial header */}
          <div className="mb-5 sm:mb-8 lg:mb-12 flex items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 sm:gap-2.5 mb-2 sm:mb-3">
                <span className="w-2 h-2 bg-[#C41E22] inline-block shrink-0" />
                <span className="font-mono-tech text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-white/70">
                  Emulsion Portfolio
                </span>
              </div>
              <h2 className="font-display font-medium text-white text-[clamp(1.45rem,3vw,2.65rem)] leading-[1.08] tracking-[-0.025em] max-w-[660px]">
                The right emulsion for every pavement layer.
              </h2>
            </div>

            {/* Crisp scroll counter readout on ALL screens */}
            <div className="flex items-center gap-2 sm:gap-3 font-mono-tech text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] text-white/50 shrink-0 pb-0.5 sm:pb-1">
              <span className="text-white font-semibold">{activeProduct.code}</span>
              <span className="text-white/25">/</span>
              <span>0{TOTAL_ITEMS}</span>
            </div>
          </div>

          {/* Asymmetric editorial split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-0 items-stretch">
            {/* Left: pinned cross-fading industrial visual */}
            <div className="lg:col-span-5 lg:pr-12 flex flex-col justify-between">
              <div className="relative w-full overflow-hidden bg-[#0E1116] aspect-[16/9] sm:aspect-[4/3]">
                {EMULSION_PRODUCTS.map((item, idx) => {
                  const media = GRADE_MEDIA[item.id] || GRADE_MEDIA['ss-1'];
                  const isActive = idx === activeIndex;
                  return (
                    <img
                      key={item.id}
                      src={media.src}
                      alt={`${item.name} — ${item.category}`}
                      className={`absolute inset-0 w-full h-full object-cover ${media.position} transition-all duration-500 ease-out ${
                        isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]'
                      }`}
                    />
                  );
                })}

                <div className="absolute inset-x-0 bottom-0 h-28 sm:h-36 bg-gradient-to-t from-[#0E1116]/95 via-[#0E1116]/65 to-transparent pointer-events-none" />

                {/* Minimal spec strip anchored along bottom edge */}
                <div className="absolute inset-x-0 bottom-0 z-10 px-4 sm:px-5 py-3 sm:py-4 flex items-end justify-between gap-4">
                  <div>
                    <div className="font-mono-tech text-[9.5px] sm:text-[10px] uppercase tracking-[0.16em] text-white/65">
                      {activeProduct.standard}
                    </div>
                    <div className="font-display font-semibold text-[16px] sm:text-[18px] text-white leading-tight mt-0.5">
                      {activeProduct.name}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-display font-semibold text-[15px] sm:text-[17px] text-[#C41E22] leading-tight">
                      {activeProduct.keyHighlight.value}
                    </div>
                    <div className="font-mono-tech text-[9px] sm:text-[9.5px] uppercase tracking-[0.14em] text-white/65 mt-0.5">
                      {activeProduct.keyHighlight.label}
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden lg:block mt-4 text-[12px] text-white/50">
                <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em]">
                  Bulk Tankers · 200L Steel Drums
                </span>
              </div>
            </div>

            {/* Right: scroll-synced product list with progress bar & rail */}
            <div className="relative lg:col-span-7 lg:pl-12 lg:border-l border-white/10 flex items-stretch justify-between gap-8 lg:gap-12">
              {/* Desktop vertical crimson progress bar riding the divider */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute left-[-1px] top-0 w-[2px] h-full bg-transparent overflow-hidden"
              >
                <div
                  ref={progressBarDesktopRef}
                  style={{ transform: 'scaleY(0.08)', transformOrigin: 'top' }}
                  className="w-full h-full bg-[#C41E22] will-change-transform"
                />
              </div>

              <div className="w-full flex flex-col justify-between">
                {/* Mobile horizontal crimson progress bar */}
                <div
                  aria-hidden="true"
                  className="lg:hidden w-full h-[2px] bg-white/15 overflow-hidden"
                >
                  <div
                    ref={progressBarMobileRef}
                    style={{ transform: 'scaleX(0.08)', transformOrigin: 'left' }}
                    className="w-full h-full bg-[#C41E22] will-change-transform"
                  />
                </div>

                {/* Clipping window: 2 rows on mobile (168px), 3 rows on desktop (336px) */}
                <div className="relative h-[168px] lg:h-[336px] overflow-hidden lg:border-t border-white/12">
                  <div
                    ref={listInnerRef}
                    className="divide-y divide-white/12 will-change-transform pb-[84px] lg:pb-[224px]"
                  >
                    {EMULSION_PRODUCTS.map((item, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <Link
                          key={item.id}
                          href={`/products/${item.id}`}
                          className="group flex items-center justify-between gap-3 sm:gap-4 h-[84px] lg:h-[112px] transition-colors"
                        >
                          <div className="flex items-baseline gap-3 sm:gap-6 min-w-0">
                            <span
                              className={`font-mono-tech text-[10.5px] sm:text-[11px] font-semibold tracking-[0.14em] transition-colors duration-300 shrink-0 ${
                                active ? 'text-[#C41E22]' : 'text-white/30'
                              }`}
                            >
                              {item.code}
                            </span>
                            <div className="min-w-0">
                              <h3
                                className={`font-display font-medium text-[clamp(1.15rem,2.15vw,1.9rem)] leading-tight tracking-[-0.02em] transition-colors duration-300 truncate ${
                                  active ? 'text-white' : 'text-white/35 group-hover:text-white'
                                }`}
                              >
                                {item.name}
                              </h3>
                              <p
                                className={`mt-0.5 sm:mt-1 text-[11.5px] sm:text-[12.5px] tracking-[0.01em] transition-colors duration-300 truncate ${
                                  active ? 'text-white/70' : 'text-white/25'
                                }`}
                              >
                                {item.category}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
                            <span
                              className={`hidden sm:inline font-mono-tech text-[10.5px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                                active ? 'text-white/80' : 'text-white/25'
                              }`}
                            >
                              {item.standard}
                            </span>
                            <ArrowRight
                              size={16}
                              className={`transition-all duration-300 ${
                                active
                                  ? 'text-[#C41E22] translate-x-1'
                                  : 'text-white/20 group-hover:text-[#C41E22] group-hover:translate-x-1'
                              }`}
                            />
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  {/* Subtle bottom fade into #0E1116 so scrolling rows emerge cleanly */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 lg:h-24 bg-gradient-to-t from-[#0E1116] via-[#0E1116]/75 to-transparent"
                  />
                </div>

                {/* Bottom utility line */}
                <div className="mt-3 sm:mt-5 pt-3 sm:pt-4 border-t border-white/10 flex items-center justify-between gap-3 text-[12px] sm:text-[12.5px]">
                  <span className="font-mono-tech text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-white/45 truncate">
                    <span className="sm:hidden">Scroll · Tap for specs</span>
                    <span className="hidden sm:inline">
                      {activeIndex < TOTAL_ITEMS - 1
                        ? 'Scroll to explore grades · Click to open specs'
                        : 'Final grade · Continue scrolling for QC Lab'}
                    </span>
                  </span>
                  <Link
                    href={`/products/${activeProduct.id}`}
                    className="inline-flex items-center gap-1.5 sm:gap-2 text-white/90 hover:text-[#C41E22] transition-colors font-medium shrink-0"
                  >
                    <span>Open {activeProduct.shortName}</span>
                    <ArrowRight size={14} className="text-[#C41E22]" />
                  </Link>
                </div>
              </div>

              {/* Subtle vertical section rail matching About section */}
              <div
                aria-hidden="true"
                className="hidden sm:flex flex-col items-center gap-4 shrink-0 self-start pt-1 select-none"
              >
                <span className="w-px h-10 bg-white/20" />
                <span
                  className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.26em] text-white/65"
                  style={{ writingMode: 'vertical-rl' }}
                >
                  <span className="text-[#C41E22] mb-2 inline-block">×</span>
                  PRODUCTS
                </span>
                <span className="w-px h-10 bg-white/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
