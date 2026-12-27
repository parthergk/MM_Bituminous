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
        className={`pointer-events-auto max-w-[1380px] mx-auto px-5 sm:px-6 py-2.5 backdrop-blur-xl backdrop-saturate-150 border flex items-center justify-between gap-6 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0E1116]/65 border-white/[0.14] shadow-[0_12px_36px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.08)]'
            : 'bg-white/[0.06] border-white/[0.14] shadow-[0_8px_32px_rgba(0,0,0,0.30),inset_0_1px_0_rgba(255,255,255,0.10)]'
        }`}
      >
        <a href="/" className="inline-flex items-center gap-2.5 focus:outline-none shrink-0">
          <img
            src="/images/MM roadmark.png"
            alt="MM Bituminous Products"
            className="h-5 sm:h-6 w-auto object-contain"
          />
          <span className="font-display font-semibold uppercase tracking-[0.06em] text-[15.5px] sm:text-[17px] text-[#EFEFEF] leading-none">
            BITUMINOUS
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[12.5px] font-normal tracking-[0.015em] text-white/80 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="hidden sm:inline-flex items-center justify-center px-4 py-1.5 bg-[#EFEFEF] text-[#0E1116] text-[12px] sm:text-[12.5px] font-semibold tracking-[0.01em] hover:bg-[#D4D8DF] transition-colors cursor-pointer whitespace-nowrap"
          >
            Request a Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-1.5 text-white/85 hover:text-white transition-colors"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="pointer-events-auto md:hidden max-w-[1380px] mx-auto mt-1.5 bg-[#0E1116]/75 backdrop-blur-xl backdrop-saturate-150 border border-white/[0.14] px-5 py-4 flex flex-col gap-3 text-white shadow-[0_12px_36px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.08)]">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-[13px] font-normal text-white/85 py-1 hover:text-white transition-colors"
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
            className="mt-1 w-full py-2 bg-[#EFEFEF] text-[#0E1116] text-[12px] font-semibold"
          >
            Request a Quote
          </button>
        </div>
      )}
    </header>
  );
}
