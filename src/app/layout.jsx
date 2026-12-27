import { IBM_Plex_Mono, Inter, Space_Grotesk } from 'next/font/google';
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
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-[#0E1116] text-[#0E1116] antialiased selection:bg-[#C41E22] selection:text-[#EFEFEF]">
        {children}
      </body>
    </html>
  );
}
