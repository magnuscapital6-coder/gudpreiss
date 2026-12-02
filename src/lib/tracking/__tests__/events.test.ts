// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  applyConsentMode,
  getEcommercePayloadForOrder,
  installVendorStubs,
  trackEcommerceEvent,
} from '@/lib/tracking/events';
import type { TrackingConfig } from '@/types/tracking';
import { DEFAULT_CONSENT_STATE } from '@/lib/privacy/consent-store';

const baseConfig: TrackingConfig = {
  version: 1,
  updated_at: '2026-01-01T00:00:00.000Z',
  audit: [],
  scripts: [
    {
      id: 's1',
      name: 'GA4',
      enabled: true,
      vendor: 'ga4',
      placement: 'head',
      consent_category: 'statistics',
      pages: { mode: 'all', patterns: [] },
      devices: 'all',
      order: 0,
      settings: { measurement_id: 'G-ABC123' },
      created_at: '2026-01-01T00:00:00.000Z',
      updated_at: '2026-01-01T00:00:00.000Z',
    },
  ],
  events: [
    {
      id: 'e1',
      event: 'purchase',
      enabled: true,
      destinations: [{ id: 'd1', vendor: 'ga4', script_id: 's1', enabled: true }],
      updated_at: '2026-01-01T00:00:00.000Z',
    },
  ],
};

function setConsent(statistics: boolean, marketing: boolean) {
  window.localStorage.setItem(
    'gudpreiss_dsgvo_consent',
    JSON.stringify({ ...DEFAULT_CONSENT_STATE, statistics, marketing })
  );
}

function memoryStorage(): Storage {
  const data = new Map<string, string>();
  return {
    get length() {
      return data.size;
    },
    clear: () => data.clear(),
    getItem: (key: string) => data.get(key) ?? null,
    key: (index: number) => Array.from(data.keys())[index] ?? null,
    removeItem: (key: string) => void data.delete(key),
    setItem: (key: string, value: string) => void data.set(key, String(value)),
  };
}

function installMemoryStorage() {
  Object.defineProperty(window, 'localStorage', { value: memoryStorage(), configurable: true });
  Object.defineProperty(window, 'sessionStorage', { value: memoryStorage(), configurable: true });
}

describe('events', () => {
  beforeEach(() => {
    installMemoryStorage();
    window.localStorage.clear();
    window.sessionStorage.clear();
    (window as unknown as { dataLayer: unknown[] }).dataLayer = [];
    delete (window as unknown as { gtag?: unknown }).gtag;
    delete (window as unknown as { fbq?: unknown }).fbq;
  });

  it('pushes events to dataLayer', () => {
    installVendorStubs(baseConfig);
    trackEcommerceEvent('purchase', { transaction_id: 'GP-1', value: 10, currency: 'EUR' });
    expect((window as unknown as { dataLayer: unknown[] }).dataLayer).toContainEqual(
      expect.objectContaining({ event: 'purchase', transaction_id: 'GP-1' })
    );
  });

  it('deduplicates purchase events by transaction id', () => {
    installVendorStubs(baseConfig);
    trackEcommerceEvent('purchase', { transaction_id: 'GP-2', value: 10 });
    trackEcommerceEvent('purchase', { transaction_id: 'GP-2', value: 10 });
    const purchases = (window as unknown as { dataLayer: Array<{ event?: string }> }).dataLayer.filter(
      (entry) => entry.event === 'purchase'
    );
    expect(purchases).toHaveLength(1);
  });

  it('maps consent mode', () => {
    installVendorStubs(baseConfig);
    applyConsentMode({
      necessary: true,
      preferences: true,
      statistics: true,
      marketing: false,
      personalization_ai: false,
      updated_at: '',
      consent_version: '',
      policy_version: '',
      profiling_enabled: false,
    });
    expect((window as unknown as { dataLayer: unknown[] }).dataLayer).toContainEqual(
      expect.objectContaining({
        event: 'consent',
        analytics_storage: 'granted',
        ad_storage: 'denied',
      })
    );
  });

  it('only calls a destination when its consent category is granted', () => {
    const gtag = vi.fn();
    (window as unknown as { gtag: typeof gtag }).gtag = gtag;
    installVendorStubs(baseConfig);

    setConsent(false, false);
    trackEcommerceEvent('purchase', { transaction_id: 'GP-3', value: 10 });
    expect(gtag).not.toHaveBeenCalled();

    setConsent(true, false);
    trackEcommerceEvent('purchase', { transaction_id: 'GP-4', value: 10 });
    expect(gtag).toHaveBeenCalledWith('event', 'purchase', expect.objectContaining({ transaction_id: 'GP-4' }));
  });

  it('maps an order to a normalized payload without personal data', () => {
    const payload = getEcommercePayloadForOrder({
      order_number: 'GP-100',
      items: [
        { product_id: 'p1', product_name: 'E-Bike', sku: 'SKU-1', unit_price: 1999, quantity: 1 },
      ],
      total_amount: 1999,
      tax_amount: 319,
      shipping_fee: 0,
      coupon_code: 'WELCOME10',
    });
    expect(payload).toMatchObject({
      transaction_id: 'GP-100',
      value: 1999,
      currency: 'EUR',
      tax: 319,
      shipping: 0,
      coupon: 'WELCOME10',
    });
    expect(payload.items?.[0]).toMatchObject({ item_id: 'p1', item_name: 'E-Bike', price: 1999, quantity: 1 });
    expect(JSON.stringify(payload)).not.toContain('customer_email');
  });
});
