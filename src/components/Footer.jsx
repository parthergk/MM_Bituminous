'use client';

import React from 'react';
import { ArrowRight, Download, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY, EMULSION_PRODUCTS } from '../data/products';

export function Footer({ onOpenQuote }) {
  return (
    <footer id="contact" className="bg-[#0E1116] text-white">
      {/* Crisp Pre-Footer Conversion Band */}
      <div className="bg-[#F6F7F9] text-[#11151C] border-t border-neutral-200">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-14 sm:py-18 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C41E22] font-semibold">
              Direct Plant Desk · Karnal
            </div>
            <h2 className="mt-2 font-display font-semibold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] tracking-[-0.025em] text-[#0E1116]">
              Need bitumen emulsion supply for your next highway tender?
            </h2>
            <p className="mt-2.5 text-[14.5px] text-[#525D6C]">
              Request pricing for bulk tanker loads or 200L steel drums, complete with IS 8887 lab
              test certificates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C41E22] text-white text-[12.5px] font-semibold uppercase tracking-[0.07em] hover:bg-[#A5161A] transition-colors cursor-pointer"
            >
              <span>Request a Quote</span>
              <ArrowRight size={15} />
            </button>

            <a
              href={`tel:${COMPANY.rawPhones[0]}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0E1116] text-white text-[12.5px] font-semibold uppercase tracking-[0.06em] hover:bg-[#0B3C78] transition-colors"
            >
              <Phone size={14} />
              <span>{COMPANY.phones[0]}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Subtle highway dashed centerline accent */}
      <div className="h-[3px] w-full bg-[#1C2129] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-85"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #F2B705 0px, #F2B705 28px, transparent 28px, transparent 52px)',
          }}
        />
      </div>

      {/* Main Dark Footer Content */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Plant Details */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-[#F2B705]">
                Manufacturing Facility
              </div>
              <p className="mt-2.5 text-[15px] text-white font-medium">{COMPANY.name}</p>
              <div className="mt-2 flex items-start gap-2.5 text-[13.5px] text-white/65 max-w-sm leading-relaxed">
                <MapPin size={16} className="text-[#C41E22] shrink-0 mt-0.5" />
                <span>{COMPANY.address}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7 pt-2">
              <a
                href={`tel:${COMPANY.rawPhones[0]}`}
                className="inline-flex items-center gap-2 text-[13.5px] text-white/80 hover:text-white transition-colors"
              >
                <Phone size={14} className="text-[#C41E22]" />
                <span>
                  {COMPANY.rawPhones[0]}, {COMPANY.rawPhones[1]}
                </span>
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="inline-flex items-center gap-2 text-[13.5px] text-white/80 hover:text-white transition-colors"
              >
                <Mail size={14} className="text-[#C41E22]" />
                <span>{COMPANY.email}</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-white/45 mb-4">
              Sections
            </div>
            <ul className="space-y-2.5 text-[13.5px] text-white/75">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  Product Grades
                </a>
              </li>
              <li>
                <a href="#lab" className="hover:text-white transition-colors">
                  QC Laboratory
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">
                  Supply Workflow
                </a>
              </li>
            </ul>
          </div>

          {/* Grades */}
          <div className="lg:col-span-3">
            <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-white/45 mb-4">
              Emulsion Grades
            </div>
            <ul className="space-y-2.5 text-[13.5px] text-white/75">
              {EMULSION_PRODUCTS.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => onOpenQuote(p.name)}
                    className="hover:text-[#F2B705] transition-colors cursor-pointer"
                  >
                    {p.name} ({p.standard})
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Downloads / Certs */}
          <div className="lg:col-span-2">
            <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-white/45 mb-4">
              Documents
            </div>
            <a
              href={COMPANY.brochurePath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/20 text-[12.5px] font-medium text-white hover:border-[#C41E22] hover:bg-[#C41E22] transition-colors"
            >
              <Download size={14} />
              <span>Brochure PDF</span>
            </a>
            <div className="mt-4 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-white/45 leading-relaxed">
              ISO 9001 Certified
              <br />
              BIS Approved · IS 8887
            </div>
          </div>
        </div>

        {/* Monumental Roofora/Movara-inspired footer wordmark */}
        <div className="pt-8 pb-4 overflow-hidden select-none">
          <div className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.88] text-white text-[clamp(2.4rem,9.2vw,8.4rem)] whitespace-nowrap">
            <span className="text-[#C41E22] mr-3 sm:mr-5">//</span>MM BITUMINOUS
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] text-white/45">
          <span>
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </span>
          <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em]">
            {COMPANY.tagline}
          </span>
        </div>
      </div>
    </footer>
  );
}
