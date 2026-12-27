'use client';

import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { HeroMovara } from './HeroMovara';
import { ProofMetrics } from './ProofMetrics';
import { ProductSpecs } from './ProductSpecs';
import { QcLabKuka } from './QcLabKuka';
import { ProcessPillars } from './ProcessPillars';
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
    <div className="min-h-screen bg-[#0E1116] text-[#11151C]">
      <Navbar onOpenQuote={handleOpenQuote} />

      <main>
        <HeroMovara onOpenQuote={handleOpenQuote} />
        <ProofMetrics />
        <ProductSpecs onOpenQuote={handleOpenQuote} />
        <QcLabKuka />
        <ProcessPillars onOpenQuote={handleOpenQuote} />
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
