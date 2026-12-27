'use client';

import React, { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { LAB_INSTRUMENTS } from '../data/products';

export function QcLabKuka() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="lab" className="bg-[#EFEFEF] text-[#11151C] py-20 sm:py-26 border-b border-neutral-300/70">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        {/* KUKA-inspired minimalist precision engineering hero card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-14 border-b border-neutral-300">
          <div className="lg:col-span-5">
            <div className="tech-brackets text-[#9AA3AF] p-6 sm:p-8 bg-[#EFEFEF]">
              <div className="tech-brackets-inner">
                <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#C41E22] font-semibold">
                  In-House QC Laboratory
                </div>
                <h2 className="mt-3 font-display font-semibold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] tracking-[-0.03em] text-[#0E1116]">
                  Every batch.
                  <br />
                  Verified.
                </h2>
                <p className="mt-4 text-[14.5px] leading-[1.68] text-[#4B5563]">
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
                  className="mt-6 inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#0B3C78] font-semibold hover:text-[#C41E22] transition-colors cursor-pointer"
                >
                  <Maximize2 size={14} />
                  <span>Inspect Real Plant Lab Photo</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative bg-[#EAEAEA] overflow-hidden">
              <img
                src="/images/lab-precision.jpg"
                alt="Precision brushed steel digital rotary viscometer testing glossy black bitumen emulsion in a studio lab setup"
                className="w-full aspect-[16/9] object-cover object-center"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-xs px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#0E1116] border border-neutral-200">
                Calibrated Daily · Zero Variance
              </div>
            </div>
          </div>
        </div>

        {/* Authentic 4-Instrument Grid framed with KUKA corner brackets */}
        <div className="mt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-[#525D6C]">
                Actual Plant Instrumentation
              </div>
              <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold text-[#0E1116]">
                4 calibrated testing stations backing every tanker load.
              </h3>
            </div>
            <div className="font-mono-tech text-[11px] text-[#525D6C]">
              Click any station to enlarge
            </div>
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
                className="group text-left bg-white p-4 border border-neutral-200/90 hover:border-[#0B3C78] transition-all flex flex-col justify-between cursor-pointer tech-brackets text-neutral-300 hover:text-[#C41E22]"
              >
                <div className="tech-brackets-inner flex flex-col h-full text-[#11151C]">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-[#0B3C78]">
                      {inst.code}
                    </span>
                    <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.12em] text-[#525D6C] bg-[#F3F4F6] px-2 py-0.5">
                      {inst.tag}
                    </span>
                  </div>

                  <div className="relative overflow-hidden bg-[#14171C] aspect-[4/3] mb-4">
                    <img
                      src={inst.image}
                      alt={`${inst.name} ${inst.subtitle} inside MM Bituminous testing lab`}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-[#0E1116]/0 group-hover:bg-[#0E1116]/20 transition-colors flex items-center justify-center">
                      <Maximize2
                        size={18}
                        className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </div>
                  </div>

                  <div className="mt-auto">
                    <h4 className="font-display font-semibold text-[15.5px] text-[#0E1116] leading-snug">
                      {inst.name}
                    </h4>
                    <p className="mt-0.5 text-[12px] font-medium text-[#C41E22]">
                      {inst.parameter}
                    </p>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-[#525D6C]">
                      {inst.description}
                    </p>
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
            className="bg-white max-w-3xl w-full p-4 sm:p-6 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-neutral-200">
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
