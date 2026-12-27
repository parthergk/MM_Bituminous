'use client';

import React, { useState } from 'react';
import { ArrowRight, Check, FileText, PackageCheck } from 'lucide-react';
import { COMPANY, EMULSION_PRODUCTS } from '../data/products';

export function ProductSpecs({ onOpenQuote }) {
  const [activeId, setActiveId] = useState(EMULSION_PRODUCTS[0].id);
  const product = EMULSION_PRODUCTS.find((p) => p.id === activeId) || EMULSION_PRODUCTS[0];

  return (
    <section id="products" className="bg-[#F6F7F9] text-[#11151C] py-20 sm:py-26 border-b border-neutral-200">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        {/* Centered Roofora-inspired heading */}
        <div className="max-w-2xl mx-auto text-center">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C41E22] font-semibold">
            Engineering Data &amp; Grades
          </div>
          <h2 className="mt-3 font-display font-semibold text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] tracking-[-0.025em] text-[#0E1116]">
            The right emulsion for every pavement layer.
          </h2>
          <p className="mt-3 text-[15px] text-[#525D6C]">
            Switch grades below to review BIS / PMGSY specification requirements directly from our
            certified product brochure.
          </p>
        </div>

        {/* Interactive tabbed switcher */}
        <div className="mt-12 border-b border-neutral-300 overflow-x-auto spec-scroll">
          <div
            role="tablist"
            aria-label="Bitumen emulsion grades"
            className="flex min-w-max justify-start md:justify-center gap-1 sm:gap-2"
          >
            {EMULSION_PRODUCTS.map((item) => {
              const active = item.id === product.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(item.id)}
                  className={`relative px-5 sm:px-7 py-4 text-[13.5px] font-semibold tracking-[0.01em] transition-colors whitespace-nowrap cursor-pointer ${
                    active ? 'text-[#0B3C78]' : 'text-[#525D6C] hover:text-[#0E1116]'
                  }`}
                >
                  <span className="font-mono-tech text-[10px] mr-2 opacity-60">{item.code}</span>
                  <span>{item.shortName}</span>
                  {active && (
                    <span className="absolute inset-x-0 bottom-[-1px] h-[3px] bg-[#C41E22]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Grade Specification View */}
        <div className="mt-10 bg-white border border-neutral-200 p-6 sm:p-10 lg:p-12 shadow-[0_6px_28px_rgba(14,17,22,0.04)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left summary & CTA */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-2.5 py-1 bg-[#0B3C78] text-white font-mono-tech text-[10.5px] uppercase tracking-[0.12em]">
                    {product.standard}
                  </span>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#525D6C]">
                    Grade {product.code} / 05
                  </span>
                </div>

                <h3 className="mt-4 font-display text-[clamp(1.75rem,2.6vw,2.3rem)] font-semibold tracking-[-0.02em] text-[#0E1116] leading-tight">
                  {product.name}
                </h3>
                <p className="mt-1 text-[13.5px] font-medium text-[#C41E22]">{product.category}</p>

                <p className="mt-5 text-[14.5px] leading-[1.68] text-[#3F4957]">
                  {product.description}
                </p>

                {/* Highlight KPI tile */}
                <div className="mt-6 inline-flex items-center gap-4 px-4 py-3 bg-[#F3F4F6] border-l-[3px] border-[#0B3C78]">
                  <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#525D6C]">
                    {product.keyHighlight.label}
                  </span>
                  <span className="font-display font-bold text-[19px] text-[#0E1116]">
                    {product.keyHighlight.value}
                  </span>
                </div>

                {/* Ideal Applications */}
                <div className="mt-7 pt-6 border-t border-neutral-200">
                  <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-[#525D6C] mb-3">
                    Primary Field Applications
                  </div>
                  <ul className="space-y-2.5">
                    {product.idealFor.map((use) => (
                      <li key={use} className="flex items-start gap-2.5 text-[13.5px] text-[#11151C]">
                        <Check size={15} className="text-[#C41E22] shrink-0 mt-0.5" />
                        <span>{use}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenQuote(product.name)}
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#C41E22] text-white text-[12.5px] font-semibold uppercase tracking-[0.07em] hover:bg-[#A5161A] transition-colors cursor-pointer"
                >
                  <span>Quote {product.shortName}</span>
                  <ArrowRight size={15} />
                </button>

                <a
                  href={COMPANY.brochurePath}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 border border-neutral-300 text-[#11151C] text-[12.5px] font-semibold hover:border-[#0B3C78] hover:text-[#0B3C78] transition-colors"
                >
                  <FileText size={15} />
                  <span>Full TDS PDF</span>
                </a>
              </div>
            </div>

            {/* Right Navy-header Spec Table + Supply Format Card */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="overflow-x-auto spec-scroll border border-neutral-200">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0B3C78] text-white">
                      <th className="py-3.5 px-5 text-[12.5px] font-semibold tracking-[0.02em]">
                        Properties (As per {product.standard})
                      </th>
                      <th className="py-3.5 px-5 text-[12.5px] font-semibold tracking-[0.02em] text-right whitespace-nowrap">
                        Specification Requirement
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200">
                    {product.specs.map((row, idx) => (
                      <tr
                        key={row.property}
                        className={idx % 2 === 1 ? 'bg-[#F8F9FB]' : 'bg-white'}
                      >
                        <td className="py-3.5 px-5 text-[13.5px] text-[#222934]">{row.property}</td>
                        <td className="py-3.5 px-5 text-[13.5px] font-mono-tech font-semibold text-[#0E1116] text-right whitespace-nowrap">
                          {row.requirement}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Packaging & Dispatch Strip featuring crisp generated drums studio shot */}
              <div className="grid grid-cols-1 sm:grid-cols-12 bg-[#F1F3F5] border border-neutral-200 overflow-hidden">
                <div className="sm:col-span-5">
                  <img
                    src="/images/emulsion-drums.jpg"
                    alt="Row of charcoal-black and crimson-red 200L industrial steel bitumen emulsion drums"
                    className="w-full h-40 sm:h-full object-cover object-center"
                  />
                </div>
                <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-[#0B3C78] font-mono-tech text-[10.5px] uppercase tracking-[0.14em] font-semibold">
                    <PackageCheck size={14} className="text-[#C41E22]" />
                    <span>Packaging &amp; Dispatch</span>
                  </div>
                  <h4 className="mt-1.5 font-display text-[17px] font-semibold text-[#0E1116]">
                    Bulk Bitumen Tankers &amp; 200L Steel Drums
                  </h4>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#525D6C]">
                    Uniform batch consistency and thermal storage stability tested before loading
                    directly from our Karnal G.T. Road facility.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
