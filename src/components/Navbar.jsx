'use client';

import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Products', href: '/#products' },
  { label: 'Process', href: '/#process' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

export function Navbar({ onOpenQuote }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 lg:px-8 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-[1380px] mx-auto px-4 sm:px-6 py-2.5 border flex items-center justify-between gap-4 sm:gap-6 transition-all duration-300 ${scrolled
            ? 'bg-[#0E1116]/88 backdrop-blur-2xl border-white/[0.08] shadow-[0_14px_40px_rgba(0,0,0,0.45)]'
            : 'bg-transparent border-transparent shadow-none'
          }`}
      >
        <a href="/" className="inline-flex items-center gap-2.5 focus:outline-none shrink-0">
          <img
            src="/images/MM roadmark.png"
            alt="MM Bituminous Products"
            className="h-5 sm:h-6 w-auto object-contain"
          />
          <span className="font-display font-semibold uppercase tracking-[0.06em] text-[14px] sm:text-[16px] text-[#EFEFEF] leading-none">
            BITUMINOUS
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[12px] sm:text-[12.5px] font-normal uppercase tracking-[0.06em] text-white/80 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="hidden sm:inline-flex items-center justify-center px-4 py-1.5 bg-[#EFEFEF] text-[#0E1116] text-[12px] sm:text-[12.5px] font-normal uppercase tracking-[0.06em] hover:bg-[#C41E22] hover:text-[#EFEFEF] transition-colors cursor-pointer whitespace-nowrap"
          >
            Request a Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-1.5 text-white/85 hover:text-white transition-colors"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="pointer-events-auto md:hidden max-w-[1380px] mx-auto mt-1.5 bg-[#0E1116]/90 backdrop-blur-2xl border border-white/[0.08] px-5 py-4 flex flex-col gap-3 text-white shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-[12px] font-normal uppercase tracking-[0.06em] text-white/85 py-1 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenQuote();
            }}
            className="mt-1 w-full py-2 bg-[#EFEFEF] text-[#0E1116] text-[12px] font-normal uppercase tracking-[0.06em]"
          >
            Request a Quote
          </button>
        </div>
      )}
    </header>
  );
}
