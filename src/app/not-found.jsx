import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0E1116] text-white flex items-center justify-center px-6">
      <div className="max-w-md text-center">
        <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C41E22] font-semibold">
          404 · Page Not Found
        </div>
        <h1 className="mt-3 font-display font-semibold text-3xl sm:text-4xl tracking-[-0.025em]">
          This grade or page doesn&apos;t exist.
        </h1>
        <p className="mt-3 text-[14.5px] text-white/65">
          Return to the homepage to browse all 5 BIS-approved emulsion grades.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 px-4 py-1.5 bg-[#EFEFEF] text-[#0E1116] text-[12px] sm:text-[12.5px] font-semibold tracking-[0.01em] hover:bg-[#C41E22] hover:text-[#EFEFEF] transition-colors"
        >
          <ArrowLeft size={13} />
          <span>Back to Home</span>
        </Link>
      </div>
    </main>
  );
}
