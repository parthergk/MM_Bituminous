import { notFound } from 'next/navigation';
import { EMULSION_PRODUCTS } from '@/data/products';
import { ProductDetailClient } from '@/components/ProductDetailClient';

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
      title: 'Product Not Found — MM Bituminous Products',
    };
  }

  return {
    title: `${product.name} (${product.standard}) — MM Bituminous Products`,
    description: `${product.category}: ${product.description}`,
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = EMULSION_PRODUCTS.find((item) => item.id === slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}
