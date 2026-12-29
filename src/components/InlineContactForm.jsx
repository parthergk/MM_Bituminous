'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { COMPANY, EMULSION_PRODUCTS } from '../data/products';

const INITIAL_FORM = {
  name: '',
  phone: '',
  grade: EMULSION_PRODUCTS[0].name,
  location: '',
  message: '',
};

export function InlineContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const inquiryText = `Hello MM Bituminous Products,\n\nQuick inquiry from website:\n- Name: ${form.name}\n- Phone: ${form.phone}\n- Grade: ${form.grade}\n- Site Location: ${form.location || 'TBD'}\n- Message: ${form.message || 'Please share pricing and dispatch details.'}\n\nThank you.`;
  const mailSubject = encodeURIComponent(
    `Inquiry: ${form.grade} (${form.name || 'Website Contact'})`
  );
  const mailBody = encodeURIComponent(inquiryText);
  const whatsappUrl = `https://wa.me/91${COMPANY.rawPhones[0]}?text=${encodeURIComponent(inquiryText)}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="w-full lg:max-w-[500px] lg:ml-auto border-t border-b border-neutral-300/80 py-7">
        <div className="flex items-start gap-3">
          <CheckCircle2 size={20} className="text-[#C41E22] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display font-medium text-[18px] text-[#0E1116]">
              Inquiry ready to send
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#525D6C]">
              Send your details for <strong>{form.grade}</strong> directly to our Karnal plant desk
              via WhatsApp or email.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 bg-[#C41E22] text-[#EFEFEF] text-[12px] sm:text-[12.5px] font-semibold tracking-[0.01em] hover:bg-[#A5161A] transition-colors whitespace-nowrap"
          >
            <MessageCircle size={13} />
            <span>Send on WhatsApp</span>
          </a>

          <a
            href={`mailto:${COMPANY.email}?subject=${mailSubject}&body=${mailBody}`}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 bg-[#0E1116] text-[#EFEFEF] text-[12px] sm:text-[12.5px] font-semibold tracking-[0.01em] hover:bg-[#C41E22] transition-colors whitespace-nowrap"
          >
            <Mail size={13} />
            <span>Send via Email</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setForm(INITIAL_FORM);
              setSubmitted(false);
            }}
            className="text-[12px] font-medium text-[#525D6C] hover:text-[#0E1116] transition-colors cursor-pointer ml-1"
          >
            Edit message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full lg:max-w-[500px] lg:ml-auto space-y-4"
      aria-label="Contact form"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#525D6C]">
            Name *
          </span>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Full name"
            className="mt-1.5 w-full bg-transparent border-b border-[#0E1116]/25 px-0 py-2 text-[14px] sm:text-[14.5px] text-[#0E1116] placeholder:text-[#525D6C]/60 focus:outline-none focus:border-[#C41E22] transition-colors"
          />
        </label>

        <label className="block">
          <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#525D6C]">
            Phone *
          </span>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 XXXXX XXXXX"
            className="mt-1.5 w-full bg-transparent border-b border-[#0E1116]/25 px-0 py-2 text-[14px] sm:text-[14.5px] text-[#0E1116] placeholder:text-[#525D6C]/60 focus:outline-none focus:border-[#C41E22] transition-colors"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#525D6C]">
            Grade
          </span>
          <select
            value={form.grade}
            onChange={(e) => setForm({ ...form, grade: e.target.value })}
            className="mt-1.5 w-full bg-[#EFEFEF] border-b border-[#0E1116]/25 px-0 py-2 text-[14px] sm:text-[14.5px] text-[#0E1116] focus:outline-none focus:border-[#C41E22] transition-colors"
          >
            {EMULSION_PRODUCTS.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#525D6C]">
            Site Location
          </span>
          <input
            type="text"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="City or highway project"
            className="mt-1.5 w-full bg-transparent border-b border-[#0E1116]/25 px-0 py-2 text-[14px] sm:text-[14.5px] text-[#0E1116] placeholder:text-[#525D6C]/60 focus:outline-none focus:border-[#C41E22] transition-colors"
          />
        </label>
      </div>

      <label className="block">
        <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#525D6C]">
          Message
        </span>
        <textarea
          rows={2}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Quantity, tanker/drum format, or delivery timeline..."
          className="mt-1.5 w-full bg-transparent border-b border-[#0E1116]/25 px-0 py-2 text-[14px] sm:text-[14.5px] text-[#0E1116] placeholder:text-[#525D6C]/60 focus:outline-none focus:border-[#C41E22] transition-colors resize-none"
        />
      </label>

      <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#525D6C]">
          Responds via WhatsApp or Email
        </span>
        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-2 px-4 py-1.5 bg-[#0E1116] text-[#EFEFEF] text-[12px] sm:text-[12.5px] font-semibold tracking-[0.01em] hover:bg-[#C41E22] transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>Send Inquiry</span>
          <ArrowRight
            size={13}
            className="group-hover:translate-x-0.5 transition-transform"
          />
        </button>
      </div>
    </form>
  );
}
