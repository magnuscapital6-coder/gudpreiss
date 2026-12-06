import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { Product } from '@/types';

const baseProduct: Product = {
  id: 'p1',
  name: 'Test Produkt',
  slug: 'test-produkt',
  sku: 'REF-TEST-001',
  price: 100,
  stock: 1,
  status: 'published',
  images: ['/images/products/test.jpg'],
  description: 'Beschreibung',
  short_description: 'Kurz',
} as unknown as Product;

let products: Product[] = [];

vi.mock('@/lib/db/db-provider', () => ({
  getProducts: async () => products,
}));

describe('Google Merchant feed condition', () => {
  beforeEach(() => {
    products = [];
  });

  it('marks REF- SKUs as refurbished', async () => {
    products = [{ ...baseProduct, sku: 'REF-Fujitsu-Lifebook-U758' }];
    const { generateGoogleMerchantFeed } = await import('@/lib/merchant/feed-generator');
    const feed = await generateGoogleMerchantFeed();
    expect(feed).toContain('<g:condition>refurbished</g:condition>');
  });

  it('keeps non-refurbished products as new by default', async () => {
    products = [{ ...baseProduct, sku: 'NEW-001', condition: undefined }];
    const { generateGoogleMerchantFeed } = await import('@/lib/merchant/feed-generator');
    const feed = await generateGoogleMerchantFeed();
    expect(feed).toContain('<g:condition>new</g:condition>');
  });

  it('respects an explicit condition for non-REF products', async () => {
    products = [{ ...baseProduct, sku: 'USED-001', condition: 'used' as Product['condition'] }];
    const { generateGoogleMerchantFeed } = await import('@/lib/merchant/feed-generator');
    const feed = await generateGoogleMerchantFeed();
    expect(feed).toContain('<g:condition>used</g:condition>');
  });
});
