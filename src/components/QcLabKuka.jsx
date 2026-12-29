'use client';

import React, { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { LAB_INSTRUMENTS } from '../data/products';

export function QcLabKuka() {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!selectedImage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedImage]);

  return (
    <section id="lab" className="scroll-mt-20 bg-[#EFEFEF] text-[#0E1116] pt-20 sm:pt-24 lg:pt-28 pb-16 sm:pb-20 lg:pb-24 border-b border-neutral-300/70">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        {/* KUKA-inspired balanced 50/50 precision engineering showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pb-12 border-b border-neutral-300/60">
          <div className="lg:col-span-6 flex">
            <div className="tech-brackets text-[#9AA3AF] p-6 sm:p-9 bg-[#EFEFEF] w-full flex flex-col justify-center">
              <div className="tech-brackets-inner">
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="w-2 h-2 bg-[#C41E22] inline-block shrink-0" />
                  <span className="font-mono-tech text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] text-[#525D6C] font-medium">
                    In-House QC Laboratory
                  </span>
                </div>
                <h2 className="font-display font-medium text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08] tracking-[-0.025em] text-[#0E1116]">
                  Every batch.
                  <br />
                  Verified.
                </h2>
                <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.65] text-[#525D6C] max-w-[460px]">
                  To guarantee zero-deviation batch fidelity, our factory operates a certified,
                  instrument-mapped analytical testing laboratory monitoring viscosity, softening
                  point, penetration, and thermal aging on every dispatch.
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedImage({
                      src: '/images/real-lab/brochure-img-3.jpg',
                      title: 'MM Bituminous In-House Analytical QC Laboratory',
                      subtitle: 'G.T. Road, Garhi Multan · Karnal (Haryana)',
                    })
                  }
                  className="mt-6 inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#0E1116] font-semibold hover:text-[#C41E22] transition-colors cursor-pointer"
                >
                  <Maximize2 size={14} />
                  <span>Inspect Real Plant Lab Photo</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex items-stretch gap-5 lg:gap-7">
            <div className="relative bg-[#E4E5E7] overflow-hidden w-full min-h-[260px] lg:min-h-0">
              <img
                src="/images/lab-precision.jpg"
                alt="Precision brushed steel digital rotary viscometer testing glossy black bitumen emulsion in a studio lab setup"
                className="w-full h-full object-cover object-center aspect-[16/10] lg:aspect-auto"
              />
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-[#EFEFEF]/90 backdrop-blur-xs px-2.5 py-1 sm:px-3 sm:py-1.5 font-mono-tech text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#0E1116] border border-neutral-300/80">
                Calibrated Daily · Zero Variance
              </div>
            </div>

            {/* Matching vertical section rail (mirrors × ABOUT & × PRODUCTS) */}
            <div
              aria-hidden="true"
              className="hidden sm:flex flex-col items-center gap-4 shrink-0 pt-1 select-none"
            >
              <span className="w-px h-10 bg-neutral-400/70" />
              <span
                className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.26em] text-[#0E1116]/70"
                style={{ writingMode: 'vertical-rl' }}
              >
                <span className="text-[#C41E22] mb-2 inline-block">×</span>
                LAB
              </span>
              <span className="w-px h-10 bg-neutral-400/70" />
            </div>
          </div>
        </div>

        {/* Authentic 4-Instrument Grid framed with KUKA corner brackets */}
        <div className="mt-10">
          <div className="flex items-center gap-2.5 mb-7">
            <span className="w-2 h-2 bg-[#C41E22] inline-block shrink-0" />
            <span className="font-mono-tech text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] text-[#525D6C] font-medium">
              Actual Plant Instrumentation · 04 Calibrated Stations
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LAB_INSTRUMENTS.map((inst) => (
              <button
                key={inst.id}
                type="button"
                onClick={() =>
                  setSelectedImage({
                    src: inst.image,
                    title: `${inst.name} — ${inst.subtitle}`,
                    subtitle: inst.description,
                  })
                }
                className="group text-left bg-[#EFEFEF] p-2.5 transition-colors flex flex-col cursor-pointer tech-brackets text-[#0E1116]/25 hover:text-[#C41E22]"
              >
                <div className="tech-brackets-inner flex flex-col h-full text-[#0E1116]">
                  <div className="relative overflow-hidden bg-[#0E1116] aspect-[4/3]">
                    <img
                      src={inst.image}
                      alt={`${inst.name} ${inst.subtitle} inside MM Bituminous testing lab`}
                      className="w-full h-full object-cover object-center grayscale-[40%] contrast-[1.04] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#EFEFEF]/90 backdrop-blur-xs border border-[#0E1116]/15 font-mono-tech text-[9.5px] font-semibold tracking-[0.14em] text-[#0E1116] group-hover:text-[#C41E22] group-hover:border-[#C41E22]/40 transition-colors">
                      {inst.code}
                    </span>

                      <div className="absolute inset-0 bg-[#0E1116]/0 group-hover:bg-[#0E1116]/20 transition-colors flex items-center justify-center">
                        <Maximize2
                          size={18}
                          className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                      </div>
                    </div>

                    <div className="pt-3.5 pb-1 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-display font-medium text-[15px] text-[#0E1116] leading-snug">
                          {inst.name}
                        </h3>
                        <p className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525D6C] group-hover:text-[#C41E22] transition-colors">
                          {inst.parameter}
                        </p>
                      </div>
                    </div>
                  </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal for authentic lab photography */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[70] bg-[#0E1116]/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
        >
          <div
            className="bg-[#EFEFEF] max-w-3xl w-full p-4 sm:p-6 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-neutral-300/80">
              <div>
                <h4 className="font-display font-semibold text-lg text-[#0E1116]">
                  {selectedImage.title}
                </h4>
                <p className="text-[13px] text-[#525D6C] mt-0.5">{selectedImage.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="p-1.5 text-[#525D6C] hover:text-[#C41E22] cursor-pointer"
                aria-label="Close image preview"
              >
                <X size={20} />
              </button>
            </div>
            <div className="mt-4 bg-[#0E1116] flex items-center justify-center max-h-[68vh] overflow-hidden">
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
