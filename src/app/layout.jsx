import { IBM_Plex_Mono, Inter, Manrope } from 'next/font/google';
import { SmoothScroll } from '@/components/SmoothScroll';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://mmbitumen.com';
const siteTitle = 'MM Bituminous Products — Precision Highway Bitumen Emulsions';
const siteDescription =
  'ISO 9001 certified & BIS approved (IS 8887) manufacturer of PMB, RS-1, SS-1, MS, and Cold Mix bitumen emulsions. 100+ MT/day plant in Karnal, Haryana.';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0E1116',
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: '%s | MM Bituminous Products',
  },
  description: siteDescription,
  keywords: [
    'bitumen emulsion manufacturer',
    'MM Bituminous Products',
    'MM Emulsion',
    'IS 8887 bitumen emulsion',
    'PMB emulsion',
    'RS-1 tack coat',
    'SS-1 prime coat',
    'MS bitumen emulsion',
    'Cold Mix emulsion',
    'bitumen emulsion Karnal Haryana',
    'highway bitumen emulsion India',
    'PMGSY PWD bitumen emulsion',
  ],
  authors: [{ name: 'MM Bituminous Products', url: siteUrl }],
  creator: 'MM Bituminous Products',
  publisher: 'MM Bituminous Products',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: '/',
    siteName: 'MM Bituminous Products',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'MM Bituminous Products — Precision Highway Bitumen Emulsions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    other: [
      { rel: 'icon', url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { rel: 'icon', url: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-[#0E1116] text-[#0E1116] antialiased selection:bg-[#C41E22] selection:text-[#EFEFEF]">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
