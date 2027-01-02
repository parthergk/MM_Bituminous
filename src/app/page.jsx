import { HomeClient } from '@/components/HomeClient';
import { COMPANY, EMULSION_PRODUCTS, FAQS } from '@/data/products';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://mmbitumen.com';
const PUBLIC_EMAIL = 'contact@mmbitumen.com';

// Add live social profile URLs here once your LinkedIn, Instagram, Facebook, and X pages are published
const SOCIAL_PROFILES = [];

export default function HomePage() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY.name,
    alternateName: [COMPANY.shortName, COMPANY.trademark],
    url: siteUrl,
    logo: `${siteUrl}/android-chrome-512x512.png`,
    image: `${siteUrl}/og-image.png`,
    description:
      'ISO 9001 certified and BIS approved (IS 8887) manufacturer of PMB, RS-1, SS-1, MS, and Cold Mix bitumen emulsions in Karnal, Haryana.',
    email: PUBLIC_EMAIL,
    telephone: COMPANY.phones[0],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Opposite Chautala Petrol Pump, G.T Road, Garhi Multan',
      addressLocality: 'Karnal',
      addressRegion: 'Haryana',
      postalCode: '132114',
      addressCountry: 'IN',
    },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: COMPANY.phones[0],
        email: PUBLIC_EMAIL,
        contactType: 'Sales & Dispatch',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        telephone: COMPANY.phones[1],
        email: PUBLIC_EMAIL,
        contactType: 'Sales',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    makesOffer: EMULSION_PRODUCTS.map((product) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Product',
        name: product.name,
        category: product.category,
        url: `${siteUrl}/products/${product.id}`,
      },
    })),
    ...(SOCIAL_PROFILES.length > 0 ? { sameAs: SOCIAL_PROFILES } : {}),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HomeClient />
    </>
  );
}
