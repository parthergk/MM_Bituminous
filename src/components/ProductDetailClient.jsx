'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, FileText, PackageCheck } from 'lucide-react';
import { COMPANY, EMULSION_PRODUCTS } from '../data/products';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { QuoteModal } from './QuoteModal';

export function ProductDetailClient({ product }) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const otherProducts = EMULSION_PRODUCTS.filter((p) => p.id !== product.id);

  return (
    <div className="min-h-screen bg-[#0E1116] text-[#0E1116]">
      <Navbar onOpenQuote={() => setQuoteOpen(true)} />

      {/* Dark asphalt product header */}
      <section className="relative bg-[#0E1116] text-white pt-28 sm:pt-32 pb-16 sm:pb-20 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 asphalt-grain opacity-60 pointer-events-none" />
        <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8">
          <Link
            href="/#products"
            className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/65 hover:text-white transition-colors"
          >
            <ArrowLeft size={14} className="text-[#C41E22]" />
            <span>Back to All Grades</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-2.5 py-1 bg-[#C41E22] text-white font-mono-tech text-[10.5px] uppercase tracking-[0.14em]">
                  {product.standard}
                </span>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/55">
                  Grade {product.code} / 05
                </span>
              </div>

              <h1 className="font-display font-semibold text-white text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.03] tracking-[-0.03em]">
                {product.name}
              </h1>
              <p className="mt-3 text-[15px] sm:text-[16.5px] text-[#D4D8DF] max-w-2xl">
                {product.category} — {product.tagline}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <button
                type="button"
                onClick={() => setQuoteOpen(true)}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#EFEFEF] text-[#0E1116] text-[12.5px] font-semibold uppercase tracking-[0.06em] hover:bg-[#C41E22] hover:text-[#EFEFEF] transition-colors cursor-pointer"
              >
                <span>Request Quote</span>
                <ArrowRight size={15} />
              </button>
              <a
                href={COMPANY.brochurePath}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 border border-white/25 text-white text-[12.5px] font-semibold hover:border-white transition-colors"
              >
                <FileText size={15} />
                <span>Brochure PDF</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Engineering Detail Canvas */}
      <main className="bg-[#EFEFEF] text-[#0E1116] py-16 sm:py-22">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Overview & Applications */}
            <div className="lg:col-span-5">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C41E22] font-semibold">
                Engineering Overview
              </div>
              <p className="mt-4 text-[15.5px] leading-[1.72] text-[#3F4957]">
                {product.description}
              </p>

              {/* Key parameter highlight */}
              <div className="mt-8 p-5 bg-[#E4E5E7] border-l-4 border-[#0E1116] flex items-center justify-between gap-4">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#525D6C]">
                  {product.keyHighlight.label}
                </span>
                <span className="font-display font-bold text-2xl text-[#0E1116]">
                  {product.keyHighlight.value}
                </span>
              </div>

              {/* Field applications */}
              <div className="mt-10 pt-8 border-t border-neutral-200">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#525D6C] mb-4">
                  Primary Field Applications
                </div>
                <ul className="space-y-3">
                  {product.idealFor.map((use) => (
                    <li key={use} className="flex items-start gap-3 text-[14.5px] text-[#0E1116]">
                      <Check size={16} className="text-[#C41E22] shrink-0 mt-1" />
                      <span>{use}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Full Spec Table & Packaging */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#525D6C] mb-3">
                  Technical Specification Table
                </div>
                <div className="overflow-x-auto spec-scroll border border-neutral-200">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#0E1116] text-white">
                        <th className="py-4 px-5 text-[13px] font-semibold tracking-[0.02em]">
                          Properties (As per {product.standard})
                        </th>
                        <th className="py-4 px-5 text-[13px] font-semibold tracking-[0.02em] text-right whitespace-nowrap">
                          Specification Requirement
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200">
                      {product.specs.map((row, idx) => (
                        <tr
                          key={row.property}
                          className={idx % 2 === 1 ? 'bg-[#E4E5E7]' : 'bg-[#EFEFEF]'}
                        >
                          <td className="py-4 px-5 text-[14px] text-[#222934]">{row.property}</td>
                          <td className="py-4 px-5 text-[14px] font-mono-tech font-semibold text-[#0E1116] text-right whitespace-nowrap">
                            {row.requirement}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Packaging Card */}
              <div className="grid grid-cols-1 sm:grid-cols-12 bg-[#E4E5E7] border border-neutral-300/80 overflow-hidden">
                <div className="sm:col-span-5">
                  <img
                    src="/images/emulsion-drums.jpg"
                    alt="Row of charcoal-black and crimson-red 200L steel bitumen emulsion drums"
                    className="w-full h-44 sm:h-full object-cover object-center"
                  />
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-[#0E1116] font-mono-tech text-[10.5px] uppercase tracking-[0.14em] font-semibold">
                    <PackageCheck size={14} className="text-[#C41E22]" />
                    <span>Packaging &amp; Dispatch</span>
                  </div>
                  <h2 className="mt-1.5 font-display text-[19px] font-semibold text-[#0E1116]">
                    Bulk Bitumen Tankers &amp; 200L Steel Drums
                  </h2>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#525D6C]">
                    Every load undergoes analytical QC verification at our Karnal G.T. Road plant
                    with batch test certificates supplied on dispatch.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Other Emulsion Grades */}
          <div className="mt-20 pt-14 border-t border-neutral-200">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#525D6C] mb-6">
              Explore Other Grades
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {otherProducts.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.id}`}
                  className="group p-5 border border-neutral-300/80 hover:border-[#0E1116] bg-[#E4E5E7] hover:bg-[#EFEFEF] transition-all flex flex-col justify-between min-h-[140px]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] font-semibold text-[#0E1116] group-hover:text-[#C41E22]">
                      {item.code}
                    </span>
                    <ArrowRight
                      size={15}
                      className="text-neutral-400 group-hover:text-[#C41E22] group-hover:translate-x-1 transition-all"
                    />
                  </div>
                  <div className="mt-6">
                    <div className="font-display font-semibold text-[17px] text-[#0E1116]">
                      {item.name}
                    </div>
                    <div className="text-[12px] text-[#525D6C] mt-0.5">{item.standard}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer onOpenQuote={() => setQuoteOpen(true)} />

      <QuoteModal
        open={quoteOpen}
        initialGrade={product.name}
        onClose={() => setQuoteOpen(false)}
      />
    </div>
  );
}
