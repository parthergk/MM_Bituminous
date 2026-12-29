'use client';

import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { HeroMovara } from './HeroMovara';
import { ProofMetrics } from './ProofMetrics';
import { ExecutionStandards } from './ExecutionStandards';
import { ProductSpecs } from './ProductSpecs';
import { QcLabKuka } from './QcLabKuka';
import { ProcessPillars } from './ProcessPillars';
import { DispatchBanner } from './DispatchBanner';
import { FaqSection } from './FaqSection';
import { Footer } from './Footer';
import { QuoteModal } from './QuoteModal';

export function HomeClient() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteGrade, setQuoteGrade] = useState('');

  const handleOpenQuote = (grade = '') => {
    setQuoteGrade(grade);
    setQuoteOpen(true);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0E1116] text-[#0E1116]">
      <Navbar onOpenQuote={handleOpenQuote} />

      <main>
        <HeroMovara onOpenQuote={handleOpenQuote} />
        <ProofMetrics />
        <ExecutionStandards />
        <ProductSpecs onOpenQuote={handleOpenQuote} />
        <QcLabKuka />
        <ProcessPillars />
        <DispatchBanner />
        <FaqSection />
      </main>

      <Footer onOpenQuote={handleOpenQuote} />

      <QuoteModal
        open={quoteOpen}
        initialGrade={quoteGrade}
        onClose={() => setQuoteOpen(false)}
      />
    </div>
  );
}
