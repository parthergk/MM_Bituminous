import { IBM_Plex_Mono, Inter, Space_Grotesk } from 'next/font/google';
import { SmoothScroll } from '@/components/SmoothScroll';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-mono',
});

export const metadata = {
  title: 'MM Bituminous Products — Precision Highway Bitumen Emulsions',
  description:
    'ISO 9001 certified & BIS approved (IS 8887) manufacturer of PMB, RS-1, SS-1, MS, and Cold Mix Bitumen Emulsions. 100+ MT/day automated plant in Karnal, Haryana.',
  openGraph: {
    title: 'MM Bituminous Products — Highway Bitumen Emulsions',
    description:
      'ISO 9001 certified & BIS approved (IS 8887) manufacturer of PMB, RS-1, SS-1, MS, and Cold Mix emulsions. 100+ MT/day automated plant in Karnal, Haryana.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'MM Bituminous Products',
    images: [
      {
        url: '/images/hero-tanker.png',
        width: 1200,
        height: 630,
        alt: 'MM Bituminous Products bulk bitumen emulsion tanker',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MM Bituminous Products — Highway Bitumen Emulsions',
    description:
      'ISO 9001 certified & BIS approved (IS 8887) bitumen emulsion manufacturer in Karnal, Haryana.',
    images: ['/images/hero-tanker.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-[#0E1116] text-[#0E1116] antialiased selection:bg-[#C41E22] selection:text-[#EFEFEF]">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
