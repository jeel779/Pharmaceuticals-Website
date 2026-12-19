import { MetadataRoute } from 'next';
import { PRODUCT_CATEGORIES } from '@/data/products';
import { PHARMA_SECTIONS } from '@/data/pharmaceuticalCatalog';
import { SURGICAL_PRODUCTS } from '@/data/surgicalCatalog';
import { NUTRA_SECTIONS } from '@/data/nutraceuticalCatalog';
import { ONCOLOGY_PRODUCTS } from '@/data/oncologyCatalog';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://kanishpharmaceuticals.com';

  const staticRoutes = [
    '',
    '/about',
    '/products',
    '/quality',
    '/global-presence',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const productRoutes = PRODUCT_CATEGORIES.map((cat) => ({
    url: `${baseUrl}/products/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  const pharmaSectionRoutes = PHARMA_SECTIONS.map((section) => ({
    url: `${baseUrl}/products/pharmaceuticals/${section.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  const surgicalProductRoutes = SURGICAL_PRODUCTS.map((product) => ({
    url: `${baseUrl}/products/surgical-products/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const nutraSectionRoutes = NUTRA_SECTIONS.map((section) => ({
    url: `${baseUrl}/products/nutraceuticals/${section.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  const oncologyProductRoutes = ONCOLOGY_PRODUCTS.map((product) => ({
    url: `${baseUrl}/products/oncology/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...productRoutes,
    ...pharmaSectionRoutes,
    ...surgicalProductRoutes,
    ...nutraSectionRoutes,
    ...oncologyProductRoutes,
  ];
}
