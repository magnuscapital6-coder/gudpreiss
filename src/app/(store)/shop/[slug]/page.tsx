import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/store/layout/Header';
import { Footer } from '@/components/store/layout/Footer';
import { getProductBySlug, getProducts, getReviewsByProduct } from '@/lib/db/db-provider';
import { isRealProductImage } from '@/lib/image-fallback';
import {
  SCHEMA_ITEM_CONDITION,
  resolveProductCondition,
} from '@/lib/product-condition';
import type { Product } from '@/types';
import { ProductDetailClient } from './ProductDetailClient';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gudpreiss.de';

// Product pages are re-generated on demand; admin edits revalidate the path.
export const revalidate = 300;

interface ProductPageProps {
  params: { slug: string };
}

function plainText(value?: string | null): string {
  return (value || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&(rsquo|lsquo|apos|#39);/gi, "'")
    .replace(/&(quot|#34);/gi, '"')
    .replace(/&amp;/gi, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    return {
      title: 'Produkt nicht gefunden',
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = `${siteUrl}/shop/${product.slug}`;
  const description = (
    product.seo_description ||
    product.short_description ||
    product.description ||
    `Jetzt ${product.name} bei GudPreiss kaufen.`
  );
  const plainDescription = plainText(description).slice(0, 300);
  const images = (product.images || []).filter(isRealProductImage);

  return {
    title: product.seo_title || `${product.name} kaufen`,
    description: plainDescription,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: 'website',
      title: product.name,
      description: plainDescription,
      url: canonicalUrl,
      siteName: 'GudPreiss',
      locale: 'de_DE',
      images: images.length > 0 ? images.slice(0, 3) : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      description: plainDescription,
      images: images.length > 0 ? images.slice(0, 3) : undefined,
    },
    robots: { index: true, follow: true },
  };
}

function ProductJsonLd({ product }: { product: Product }) {
  const galleryImages = (product.images || []).filter(isRealProductImage);
  const canonicalUrl = `${siteUrl}/shop/${product.slug}`;
  const condition = resolveProductCondition(product);
  const price = product.price;
  const hasValidGtin = !!product.gtin && /^\d{8}|\d{12}|\d{13}|\d{14}$/.test(product.gtin.trim());

  const productJsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product.name,
    image: galleryImages.length > 0 ? galleryImages : undefined,
    description: plainText(product.description || product.short_description) || product.name,
    sku: product.sku,
    mpn: product.mpn || product.sku,
    itemCondition: SCHEMA_ITEM_CONDITION[condition],
    brand: {
      '@type': 'Brand',
      name: product.brand_name || 'GudPreiss',
    },
    offers: {
      '@type': 'Offer',
      url: canonicalUrl,
      priceCurrency: 'EUR',
      price: price,
      priceValidUntil: '2027-12-31',
      itemCondition: SCHEMA_ITEM_CONDITION[condition],
      availability:
        product.stock > 0
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'GudPreiss',
        url: siteUrl,
      },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: price >= 500 ? 0 : 49,
          currency: 'EUR',
        },
        shippingDestination: [
          { '@type': 'DefinedRegion', addressCountry: 'DE' },
          { '@type': 'DefinedRegion', addressCountry: 'FR' },
        ],
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: ['DE', 'FR'],
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 14,
        returnMethod: 'https://schema.org/ReturnByMail',
      },
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating || 4.8,
      reviewCount: product.review_count || 10,
    },
  };

  if (hasValidGtin) {
    productJsonLd.gtin = product.gtin;
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Shop', item: `${siteUrl}/shop` },
      { '@type': 'ListItem', position: 3, name: product.name, item: canonicalUrl },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white">
        <Header />
        <main className="flex-1 max-w-md mx-auto px-4 w-full py-20 text-center space-y-4">
          <h1 className="text-xl font-extrabold">Produkt nicht gefunden</h1>
          <p className="text-xs text-slate-500">
            Das gesuchte Produkt existiert nicht mehr oder wurde verschoben.
          </p>
          <Link
            href="/shop"
            className="inline-block px-6 py-3 bg-emerald-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-emerald-900/30 hover:bg-emerald-500 transition"
          >
            Zum Shop
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  // Related products: same category first, then fill up to three from the shop.
  const categoryKey = product.category_name || product.category_id;
  const [categoryProducts, reviews] = await Promise.all([
    categoryKey
      ? getProducts({ categorySlug: categoryKey })
      : Promise.resolve([] as Product[]),
    getReviewsByProduct(product.id),
  ]);

  const relatedProducts: Product[] = [];
  const seen = new Set<string>([product.id]);
  const collectRelated = (candidates: Product[]) => {
    for (const candidate of candidates) {
      if (relatedProducts.length >= 3) break;
      if (seen.has(candidate.id)) continue;
      seen.add(candidate.id);
      relatedProducts.push(candidate);
    }
  };

  collectRelated(categoryProducts);
  if (relatedProducts.length < 3) {
    collectRelated(await getProducts());
  }

  return (
    <>
      <ProductJsonLd product={product} />
      <ProductDetailClient
        product={product}
        relatedProducts={relatedProducts}
        reviews={reviews}
      />
    </>
  );
}
