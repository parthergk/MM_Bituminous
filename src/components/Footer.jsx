'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY, EMULSION_PRODUCTS } from '../data/products';

export function Footer({ onOpenQuote }) {
  return (
    <footer id="contact" className="bg-[#0E1116] text-white">
      {/* Main Dark Footer Content */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20 pb-10">
        {/* Footer CTA — title + compact buttons on left, subtitle on right, no divider line */}
        <div className="mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12">
          <div className="max-w-xl">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-2 h-2 bg-[#C41E22] inline-block shrink-0" />
              <span className="font-mono-tech text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-white/65 font-medium">
                Direct Plant Desk · Karnal
              </span>
            </div>
            <h2 className="font-display font-semibold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] tracking-[-0.025em] text-white">
              Need bitumen emulsion supply for your next highway tender?
            </h2>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="group inline-flex items-center justify-center gap-2 px-4 py-1.5 bg-[#EFEFEF] text-[#0E1116] text-[12px] sm:text-[12.5px] font-semibold tracking-[0.01em] hover:bg-[#C41E22] hover:text-[#EFEFEF] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Request a Quote</span>
                <ArrowRight
                  size={13}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </button>

              <a
                href={`tel:${COMPANY.rawPhones[0]}`}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 border border-white/25 text-white text-[12px] sm:text-[12.5px] font-medium hover:border-[#C41E22] hover:text-[#EFEFEF] transition-colors whitespace-nowrap"
              >
                <Phone size={12} className="text-[#C41E22]" />
                <span>{COMPANY.phones[0]}</span>
              </a>
            </div>
          </div>

          <p className="text-[14px] leading-[1.6] text-[#D4D8DF] max-w-[380px] lg:ml-auto lg:text-right">
            Request pricing for bulk tanker loads or 200L steel drums, complete with IS 8887 lab
            test certificates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Plant Details */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-[#C41E22]">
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
                <a href="/#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/#products" className="hover:text-white transition-colors">
                  Product Grades
                </a>
              </li>
              <li>
                <a href="/#lab" className="hover:text-white transition-colors">
                  QC Laboratory
                </a>
              </li>
              <li>
                <a href="/#process" className="hover:text-white transition-colors">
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
                  <Link
                    href={`/products/${p.id}`}
                    className="hover:text-[#C41E22] transition-colors"
                  >
                    {p.name} ({p.standard})
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-2">
            <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-white/45 mb-4">
              Certifications
            </div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-white/75 leading-relaxed">
              ISO 9001 Certified
              <br />
              BIS Approved · IS 8887
              <br />
              <span className="text-white/45">100+ MT / Day Plant</span>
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
