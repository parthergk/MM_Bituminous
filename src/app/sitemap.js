import { EMULSION_PRODUCTS } from '@/data/products';

export default function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://mmbitumen.com';
  const lastModified = new Date();

  const productRoutes = EMULSION_PRODUCTS.map((product) => ({
    url: `${baseUrl}/products/${product.id}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    ...productRoutes,
  ];
}
