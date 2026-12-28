'use client';

import React, { useEffect, useRef, useState } from 'react';
import { SUPPLY_STEPS } from '../data/products';

const TOTAL_STEPS = SUPPLY_STEPS.length;

export function ProcessPillars() {
  const trackRef = useRef(null);
  const progressLineDesktopRef = useRef(null);
  const progressLineMobileRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const activeStepRef = useRef(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      if (progressLineDesktopRef.current) progressLineDesktopRef.current.style.width = '100%';
      if (progressLineMobileRef.current) progressLineMobileRef.current.style.height = '100%';
      setActiveStep(TOTAL_STEPS - 1);
      return;
    }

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

      // Drive horizontal crimson line on desktop and vertical crimson line on mobile/tablet
      if (progressLineDesktopRef.current) {
        progressLineDesktopRef.current.style.width = `${progress * 100}%`;
      }
      if (progressLineMobileRef.current) {
        progressLineMobileRef.current.style.height = `${progress * 100}%`;
      }

      // Snap active stage cleanly as the progress line reaches each node
      const nextStep = Math.min(
        TOTAL_STEPS - 1,
        Math.max(0, Math.floor(progress * (TOTAL_STEPS - 1) + 0.25))
      );

      if (nextStep !== activeStepRef.current) {
        activeStepRef.current = nextStep;
        setActiveStep(nextStep);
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

  const currentStep = SUPPLY_STEPS[activeStep] || SUPPLY_STEPS[0];

  return (
    <section
      id="process"
      ref={trackRef}
      className="scroll-mt-20 relative bg-[#EFEFEF] text-[#0E1116] h-[250svh] lg:h-[260vh]"
    >
      {/* Sticky full-viewport frame on ALL screen sizes */}
      <div className="sticky top-0 h-[100svh] flex flex-col justify-center overflow-hidden pt-16 pb-6 lg:py-0">
        <div className="w-full max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="mb-7 sm:mb-10 lg:mb-14 flex items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 sm:gap-2.5 mb-2 sm:mb-3">
                <span className="w-2 h-2 bg-[#C41E22] inline-block shrink-0" />
                <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#525D6C] font-medium">
                  Supply Workflow
                </span>
              </div>
              <h2 className="font-display font-medium text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.025em] text-[#0E1116]">
                From tender spec to site dispatch.
              </h2>
            </div>

            {/* Matching scroll stage counter readout on ALL screens */}
            <div className="flex items-center gap-2 sm:gap-3 font-mono-tech text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] text-[#525D6C] shrink-0 pb-0.5 sm:pb-1">
              <span className="text-[#0E1116] font-semibold">{currentStep.step}</span>
              <span className="text-neutral-400">/</span>
              <span>0{TOTAL_STEPS}</span>
            </div>
          </div>

          <div className="relative">
            {/* Desktop horizontal hairline track */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-[11px] inset-x-0 h-px bg-neutral-300"
            >
              <div
                ref={progressLineDesktopRef}
                style={{ width: '0%' }}
                className="h-[2px] bg-[#C41E22] -mt-[0.5px] will-change-[width]"
              />
            </div>

            {/* Mobile/Tablet vertical hairline track */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute top-[12px] bottom-[16px] left-[11px] w-px bg-neutral-300"
            >
              <div
                ref={progressLineMobileRef}
                style={{ height: '0%' }}
                className="w-[2px] bg-[#C41E22] -ml-[0.5px] will-change-[height]"
              />
            </div>

            <div className="flex flex-col lg:grid lg:grid-cols-4 gap-5 sm:gap-7 lg:gap-8">
              {SUPPLY_STEPS.map((item, idx) => {
                const isReached = idx <= activeStep;
                const isActive = idx === activeStep;
                return (
                  <div
                    key={item.step}
                    className="flex items-start lg:flex-col gap-4 lg:gap-0 text-left"
                  >
                    {/* Node marker + stage code */}
                    <div className="flex items-center gap-3 lg:mb-7 shrink-0 pt-0.5 lg:pt-0">
                      <span
                        className={`relative z-10 w-6 h-6 flex items-center justify-center border transition-all duration-200 ${
                          isActive
                            ? 'bg-[#C41E22] border-[#C41E22]'
                            : isReached
                            ? 'bg-[#0E1116] border-[#0E1116]'
                            : 'bg-[#EFEFEF] border-neutral-400'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 transition-colors ${
                            isActive || isReached ? 'bg-[#EFEFEF]' : 'bg-neutral-400'
                          }`}
                        />
                      </span>
                      <span
                        className={`hidden lg:inline font-mono-tech text-[10.5px] uppercase tracking-[0.16em] transition-colors ${
                          isActive ? 'text-[#C41E22] font-semibold' : 'text-[#525D6C]'
                        }`}
                      >
                        Stage {item.step}
                      </span>
                    </div>

                    <div className="min-w-0">
                      {/* Desktop oversized quiet numeral */}
                      <div
                        className={`hidden lg:block font-display font-semibold text-[clamp(2.2rem,3.4vw,3.1rem)] leading-none tracking-[-0.04em] transition-colors duration-200 ${
                          isActive
                            ? 'text-[#0E1116]'
                            : isReached
                            ? 'text-[#0E1116]/65'
                            : 'text-[#0E1116]/20'
                        }`}
                      >
                        {item.step}
                      </div>

                      {/* Mobile compact stage tag */}
                      <span
                        className={`lg:hidden font-mono-tech text-[9.5px] uppercase tracking-[0.16em] transition-colors ${
                          isActive ? 'text-[#C41E22] font-semibold' : 'text-[#525D6C]/70'
                        }`}
                      >
                        Stage {item.step}
                      </span>

                      <h3
                        className={`mt-0.5 lg:mt-4 font-display font-semibold text-[16px] sm:text-[17.5px] lg:text-[18px] leading-snug transition-colors ${
                          isActive
                            ? 'text-[#0E1116]'
                            : isReached
                            ? 'text-[#0E1116]/80'
                            : 'text-[#0E1116]/40'
                        }`}
                      >
                        {item.title}
                      </h3>

                      <p
                        className={`mt-1 lg:mt-2.5 text-[12.5px] sm:text-[13.5px] leading-[1.52] lg:leading-[1.65] max-w-[360px] lg:max-w-[280px] transition-colors ${
                          isReached ? 'text-[#525D6C]' : 'text-[#525D6C]/50'
                        }`}
                      >
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
