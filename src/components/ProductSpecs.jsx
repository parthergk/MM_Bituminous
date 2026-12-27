'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { COMPANY, EMULSION_PRODUCTS } from '../data/products';

export function ProductSpecs() {
  return (
    <section
      id="products"
      className="bg-[#F6F7F9] text-[#11151C] py-20 sm:py-26 border-b border-neutral-200"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        {/* Title-only editorial header (no subtitle) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C41E22] font-semibold">
              <span className="w-6 h-[2px] bg-[#C41E22]" />
              <span>Emulsion Portfolio</span>
            </div>
            <h2 className="mt-3 font-display font-semibold text-[clamp(1.85rem,3.1vw,2.75rem)] leading-[1.1] tracking-[-0.025em] text-[#0E1116]">
              The right emulsion for every pavement layer.
            </h2>
          </div>

          <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#525D6C] shrink-0">
            05 Certified Grades · Select to view specs
          </div>
        </div>

        {/* Clean architectural product index rows */}
        <div className="border-y border-neutral-300/80 divide-y divide-neutral-300/80">
          {EMULSION_PRODUCTS.map((item) => (
            <Link
              key={item.id}
              href={`/products/${item.id}`}
              className="group grid grid-cols-12 items-center gap-4 py-6 sm:py-7 px-2 sm:px-4 -mx-2 sm:-mx-4 hover:bg-white transition-colors duration-200"
            >
              {/* Index */}
              <div className="col-span-2 sm:col-span-1 font-mono-tech text-[12px] font-semibold tracking-[0.12em] text-[#0B3C78] group-hover:text-[#C41E22] transition-colors">
                {item.code}
              </div>

              {/* Name & concise category */}
              <div className="col-span-10 sm:col-span-5 lg:col-span-5">
                <h3 className="font-display font-semibold text-[clamp(1.25rem,1.9vw,1.65rem)] tracking-[-0.02em] text-[#0E1116] group-hover:text-[#0B3C78] transition-colors leading-tight">
                  {item.name}
                </h3>
                <p className="mt-1 text-[12.5px] text-[#647080]">{item.category}</p>
              </div>

              {/* Standard */}
              <div className="hidden md:flex md:col-span-2 items-center">
                <span className="px-2.5 py-1 border border-neutral-300 bg-white group-hover:border-[#0B3C78]/40 font-mono-tech text-[10.5px] uppercase tracking-[0.1em] text-[#11151C] whitespace-nowrap">
                  {item.standard}
                </span>
              </div>

              {/* Single key metric */}
              <div className="col-span-8 sm:col-span-3 lg:col-span-2 pl-0 sm:pl-2">
                <div className="font-display font-semibold text-[16px] sm:text-[17px] text-[#0E1116] leading-tight">
                  {item.keyHighlight.value}
                </div>
                <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.12em] text-[#647080] mt-0.5">
                  {item.keyHighlight.label}
                </div>
              </div>

              {/* Action arrow */}
              <div className="col-span-4 sm:col-span-3 lg:col-span-2 flex items-center justify-end gap-2.5 text-[12.5px] font-semibold text-[#0E1116] group-hover:text-[#C41E22] transition-colors">
                <span className="hidden sm:inline tracking-[0.02em]">View Specs</span>
                <ArrowRight
                  size={16}
                  className="text-[#C41E22] group-hover:translate-x-1.5 transition-transform duration-200"
                />
              </div>
            </Link>
          ))}
        </div>

        {/* Minimal bottom utility bar */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-[#525D6C]">
          <span>Available in Bulk Bitumen Tankers &amp; 200L Steel Drums across North India.</span>
          <a
            href={COMPANY.brochurePath}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-[#0B3C78] hover:text-[#C41E22] transition-colors shrink-0"
          >
            <Download size={14} />
            <span>Download Full Brochure (PDF)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
