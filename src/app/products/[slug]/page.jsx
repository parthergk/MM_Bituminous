import { notFound } from 'next/navigation';
import { COMPANY, EMULSION_PRODUCTS } from '@/data/products';
import { ProductDetailClient } from '@/components/ProductDetailClient';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://mmbitumen.com';

export function generateStaticParams() {
  return EMULSION_PRODUCTS.map((product) => ({
    slug: product.id,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = EMULSION_PRODUCTS.find((item) => item.id === slug);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  const pageTitle = `${product.name} (${product.standard})`;
  const shortDesc = `${product.category} — ${product.tagline}. Batch-verified ${product.standard} emulsion manufactured in Karnal, Haryana by MM Bituminous Products.`;

  return {
    title: pageTitle,
    description: shortDesc,
    alternates: {
      canonical: `/products/${product.id}`,
    },
    openGraph: {
      title: `${pageTitle} | MM Bituminous Products`,
      description: shortDesc,
      url: `/products/${product.id}`,
      siteName: COMPANY.name,
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: product.image,
          alt: `${product.name} — ${product.category}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${pageTitle} | MM Bituminous Products`,
      description: shortDesc,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = EMULSION_PRODUCTS.find((item) => item.id === slug);

  if (!product) {
    notFound();
  }

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: `${siteUrl}${product.image}`,
    category: product.category,
    brand: {
      '@type': 'Brand',
      name: COMPANY.trademark,
    },
    manufacturer: {
      '@type': 'Organization',
      name: COMPANY.name,
      url: siteUrl,
    },
    additionalProperty: product.specs.map((spec) => ({
      '@type': 'PropertyValue',
      name: spec.property,
      value: spec.requirement,
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Products', item: `${siteUrl}/#products` },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.name,
        item: `${siteUrl}/products/${product.id}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ProductDetailClient product={product} />
    </>
  );
}
