'use client';

import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQS } from '../data/products';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 bg-[#EFEFEF] text-[#0E1116] py-20 sm:py-24 lg:py-28 border-t border-neutral-300/70"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-2 h-2 bg-[#C41E22] inline-block shrink-0" />
              <span className="font-mono-tech text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] text-[#525D6C] font-medium">
                FAQs
              </span>
            </div>

            <h2 className="font-display font-medium text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08] tracking-[-0.025em] text-[#0E1116]">
              Frequently asked
              <br />
              questions.
            </h2>
          </div>

          {/* Right Clean Accordion */}
          <div className="lg:col-span-8 border-t border-b border-neutral-300/80 divide-y divide-neutral-300/80">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const num = String(idx + 1).padStart(2, '0');
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <div key={item.id} className="group">
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(idx)}
                    className="w-full py-5 sm:py-6 flex items-start justify-between gap-4 sm:gap-6 text-left cursor-pointer"
                  >
                    <div className="flex items-start gap-4 sm:gap-6 min-w-0">
                      <span
                        className={`font-mono-tech text-[10.5px] sm:text-[11px] font-semibold tracking-[0.14em] pt-1.5 shrink-0 transition-colors ${
                          isOpen
                            ? 'text-[#C41E22]'
                            : 'text-[#525D6C]/60 group-hover:text-[#0E1116]'
                        }`}
                      >
                        {num}
                      </span>
                      <span
                        className={`font-display font-medium text-[16px] sm:text-[18px] leading-[1.35] tracking-[-0.01em] transition-colors ${
                          isOpen
                            ? 'text-[#0E1116]'
                            : 'text-[#0E1116]/90 group-hover:text-[#0E1116]'
                        }`}
                      >
                        {item.question}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-1 shrink-0 transition-all duration-200 ${
                        isOpen
                          ? 'rotate-45 text-[#C41E22]'
                          : 'rotate-0 text-[#525D6C] group-hover:text-[#0E1116]'
                      }`}
                    >
                      <Plus size={18} strokeWidth={1.75} />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pl-9 sm:pl-12 pr-6 text-[14.5px] sm:text-[15px] leading-[1.7] text-[#525D6C] max-w-[68ch]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
