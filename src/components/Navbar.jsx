import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { label: 'Products', href: '#products' },
  { label: 'QC Lab', href: '#lab' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenQuote }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-neutral-200 shadow-[0_1px_12px_rgba(14,17,22,0.06)] py-3'
          : 'bg-[#0E1116]/70 backdrop-blur-sm border-b border-white/10 py-4'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
        <a href="#top" className="focus:outline-none">
          <BrandLogo variant={scrolled ? 'light-bg' : 'dark-bg'} />
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-[13px] font-medium tracking-[0.02em] transition-colors ${
                scrolled
                  ? 'text-[#333C4A] hover:text-[#C41E22]'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[12px] font-semibold tracking-[0.06em] uppercase transition-all cursor-pointer ${
              scrolled
                ? 'bg-[#C41E22] text-white hover:bg-[#A5161A]'
                : 'bg-white text-[#0E1116] hover:bg-[#C41E22] hover:text-white'
            }`}
          >
            Request a Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`md:hidden p-2 transition-colors ${
              scrolled ? 'text-[#0E1116]' : 'text-white'
            }`}
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className={`md:hidden border-t px-5 py-5 flex flex-col gap-4 ${
            scrolled
              ? 'bg-white border-neutral-200 text-[#11151C]'
              : 'bg-[#0E1116] border-white/10 text-white'
          }`}
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium py-1 hover:text-[#C41E22] transition-colors"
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
            className="mt-2 w-full py-3 bg-[#C41E22] text-white text-xs font-semibold uppercase tracking-[0.08em]"
          >
            Request a Quote
          </button>
        </div>
      )}
    </header>
  );
}
