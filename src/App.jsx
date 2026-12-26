import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroMovara } from './components/HeroMovara';
import { ProofMetrics } from './components/ProofMetrics';
import { ProductSpecs } from './components/ProductSpecs';
import { QcLabKuka } from './components/QcLabKuka';
import { ProcessPillars } from './components/ProcessPillars';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';

export default function App() {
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
