'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Phone, X } from 'lucide-react';
import { COMPANY, EMULSION_PRODUCTS } from '../data/products';

export function QuoteModal({ open, initialGrade = '', onClose }) {
  const [form, setForm] = useState({
    grade: initialGrade || EMULSION_PRODUCTS[0].name,
    packaging: 'Bulk Bitumen Tanker',
    quantity: '20 MT',
    location: '',
    name: '',
    company: '',
    phone: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    setSubmitted(false);
    setForm((prev) => ({
      ...prev,
      grade: initialGrade || prev.grade || EMULSION_PRODUCTS[0].name,
    }));

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, initialGrade, onClose]);

  if (!open) return null;

  const rfqText = `Hello MM Bituminous Products,\n\nI would like a quotation for:\n- Grade: ${form.grade}\n- Packaging: ${form.packaging}\n- Estimated Quantity: ${form.quantity}\n- Delivery Location: ${form.location || 'TBD'}\n- Contact Name: ${form.name}\n- Organization: ${form.company}\n- Phone: ${form.phone}\n- Notes: ${form.notes || 'None'}\n\nThank you.`;
  const mailSubject = encodeURIComponent(
    `RFQ: ${form.grade} — ${form.quantity} (${form.company || form.name || 'Inquiry'})`
  );
  const mailBody = encodeURIComponent(rfqText);
  const whatsappUrl = `https://wa.me/91${COMPANY.rawPhones[0]}?text=${encodeURIComponent(rfqText)}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[80] bg-[#0E1116]/80 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Request a Quote"
    >
      <div
        data-lenis-prevent
        className="bg-[#EFEFEF] text-[#0E1116] w-full max-w-xl shadow-2xl max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0E1116] text-white px-6 py-5 flex items-start justify-between gap-4 border-b-[3px] border-[#C41E22]">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#D4D8DF]">
              Direct Factory RFQ
            </div>
            <h3 className="font-display text-xl font-semibold mt-1">
              Request a Bitumen Emulsion Quote
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-white/65 hover:text-white p-1 cursor-pointer"
            aria-label="Close quote modal"
          >
            <X size={20} />
          </button>
        </div>

        {submitted ? (
          <div className="p-7 sm:p-8 text-center">
            <div className="w-12 h-12 rounded-full bg-[#0E1116]/8 text-[#0E1116] flex items-center justify-center mx-auto">
              <CheckCircle2 size={26} />
            </div>
            <h4 className="mt-4 font-display text-2xl font-semibold text-[#0E1116]">
              Inquiry Prepared
            </h4>
            <p className="mt-2 text-[14px] text-[#525D6C] max-w-md mx-auto leading-relaxed">
              Your quote request for <strong>{form.grade}</strong> ({form.quantity},{' '}
              {form.packaging}) is ready. Send it directly via email or call our Karnal dispatch
              desk below.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row flex-wrap justify-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-1.5 bg-[#C41E22] text-white text-[12px] sm:text-[12.5px] font-semibold tracking-[0.01em] hover:bg-[#A5161A] transition-colors"
              >
                <MessageCircle size={13} />
                <span>Send on WhatsApp</span>
              </a>
              <a
                href={`mailto:${COMPANY.email}?subject=${mailSubject}&body=${mailBody}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-1.5 bg-[#0E1116] text-white text-[12px] sm:text-[12.5px] font-semibold tracking-[0.01em] hover:bg-[#C41E22] transition-colors"
              >
                <Mail size={13} />
                <span>Send via Email</span>
              </a>
              <a
                href={`tel:${COMPANY.rawPhones[0]}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-1.5 border border-[#0E1116]/25 text-[#0E1116] text-[12px] sm:text-[12.5px] font-medium hover:border-[#C41E22] hover:text-[#C41E22] transition-colors"
              >
                <Phone size={13} />
                <span>Call {COMPANY.phones[0]}</span>
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#525D6C]">
                  Emulsion Grade
                </span>
                <select
                  value={form.grade}
                  onChange={(e) => setForm({ ...form, grade: e.target.value })}
                  className="mt-1.5 w-full border border-neutral-300 px-3 py-2.5 text-[13.5px] focus:outline-none focus:border-[#0E1116] bg-[#EFEFEF]"
                >
                  {EMULSION_PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} ({p.standard})
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#525D6C]">
                  Supply Format
                </span>
                <select
                  value={form.packaging}
                  onChange={(e) => setForm({ ...form, packaging: e.target.value })}
                  className="mt-1.5 w-full border border-neutral-300 px-3 py-2.5 text-[13.5px] focus:outline-none focus:border-[#0E1116] bg-[#EFEFEF]"
                >
                  <option>Bulk Bitumen Tanker</option>
                  <option>200L Steel Drums</option>
                  <option>Both Tanker &amp; Drums</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#525D6C]">
                  Estimated Quantity
                </span>
                <input
                  type="text"
                  required
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  placeholder="e.g. 25 MT / 120 Drums"
                  className="mt-1.5 w-full border border-neutral-300 px-3 py-2.5 text-[13.5px] focus:outline-none focus:border-[#0E1116]"
                />
              </label>

              <label className="block">
                <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#525D6C]">
                  Site / Delivery Location
                </span>
                <input
                  type="text"
                  required
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="City / Highway Project"
                  className="mt-1.5 w-full border border-neutral-300 px-3 py-2.5 text-[13.5px] focus:outline-none focus:border-[#0E1116]"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#525D6C]">
                  Your Name
                </span>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Full Name"
                  className="mt-1.5 w-full border border-neutral-300 px-3 py-2.5 text-[13.5px] focus:outline-none focus:border-[#0E1116]"
                />
              </label>

              <label className="block">
                <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#525D6C]">
                  Phone Number
                </span>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 XXXXX XXXXX"
                  className="mt-1.5 w-full border border-neutral-300 px-3 py-2.5 text-[13.5px] focus:outline-none focus:border-[#0E1116]"
                />
              </label>
            </div>

            <label className="block">
              <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#525D6C]">
                Organization / Contractor Name
              </span>
              <input
                type="text"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="Company or Agency (Optional)"
                className="mt-1.5 w-full border border-neutral-300 px-3 py-2.5 text-[13.5px] focus:outline-none focus:border-[#0E1116]"
              />
            </label>

            <label className="block">
              <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#525D6C]">
                Tender Notes / Delivery Timeline
              </span>
              <textarea
                rows={2}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Any specific testing report or dispatch schedule requirement..."
                className="mt-1.5 w-full border border-neutral-300 px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#0E1116] resize-none"
              />
            </label>

            <div className="pt-2 flex items-center justify-between gap-4">
              <span className="text-[11.5px] text-[#525D6C]">
                Or call {COMPANY.phones[0]} directly
              </span>
              <button
                type="submit"
                className="px-4 py-1.5 bg-[#C41E22] text-white text-[12px] sm:text-[12.5px] font-semibold tracking-[0.01em] hover:bg-[#A5161A] transition-colors cursor-pointer"
              >
                Prepare Quote Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
