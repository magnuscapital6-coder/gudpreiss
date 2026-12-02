import { getStoredConsent } from '@/lib/privacy/consent-store';
import { isConsentGranted } from '@/lib/tracking/targeting';
import type { ConsentState } from '@/types/privacy';
import type {
  ConversionEvent,
  EcommerceEventName,
  EventDestination,
  TrackingConfig,
  TrackingScript,
  TrackingVendor,
} from '@/types/tracking';

export type EcommerceItem = {
  item_id: string;
  item_name: string;
  price: number;
  quantity: number;
  item_brand?: string;
  item_category?: string;
  item_variant?: string;
  sku?: string;
};

export type EcommercePayload = {
  transaction_id?: string;
  value?: number;
  currency?: string;
  tax?: number;
  shipping?: number;
  coupon?: string;
  items?: EcommerceItem[];
  method?: string;
  event_id?: string;
  [key: string]: unknown;
};

type EventNameMap = { ga4: string; meta: string; tiktok: string };

export const DEFAULT_EVENT_NAMES: Record<EcommerceEventName, EventNameMap> = {
  purchase: { ga4: 'purchase', meta: 'Purchase', tiktok: 'CompletePayment' },
  add_to_cart: { ga4: 'add_to_cart', meta: 'AddToCart', tiktok: 'AddToCart' },
  begin_checkout: { ga4: 'begin_checkout', meta: 'InitiateCheckout', tiktok: 'InitiateCheckout' },
  view_item: { ga4: 'view_item', meta: 'ViewContent', tiktok: 'ViewContent' },
  sign_up: { ga4: 'sign_up', meta: 'CompleteRegistration', tiktok: 'CompleteRegistration' },
  generate_lead: { ga4: 'generate_lead', meta: 'Lead', tiktok: 'SubmitForm' },
};

type TrackingWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
  ttq?: { track?: (...args: unknown[]) => void; page?: (...args: unknown[]) => void; load?: (...args: unknown[]) => void };
  pintrk?: (...args: unknown[]) => void;
  snaptr?: (...args: unknown[]) => void;
  lintrk?: (action: string, data: Record<string, unknown>) => void;
  gudpreissTracking?: {
    track: (event: string, payload?: EcommercePayload) => void;
    getConsent: () => ConsentState;
    getConfig: () => TrackingConfig;
  };
};

const EMPTY_CONFIG: TrackingConfig = {
  version: 0,
  updated_at: '1970-01-01T00:00:00.000Z',
  scripts: [],
  events: [],
  audit: [],
};

let currentConfig: TrackingConfig = EMPTY_CONFIG;
let consentDefaultApplied = false;

function trackingWindow(): TrackingWindow | null {
  return typeof window !== 'undefined' ? (window as TrackingWindow) : null;
}

export function configureTracking(config: TrackingConfig): void {
  currentConfig = config;
}

export function getTrackingConfigSnapshot(): TrackingConfig {
  return currentConfig;
}

function ensureDataLayer(win: TrackingWindow): unknown[] {
  win.dataLayer = win.dataLayer || [];
  return win.dataLayer;
}

function configuredVendors(config: TrackingConfig): Set<TrackingVendor> {
  const vendors = new Set<TrackingVendor>();
  config.scripts.forEach((script) => vendors.add(script.vendor));
  config.events.forEach((event) => {
    event.destinations.forEach((destination) => {
      if (destination.vendor !== 'custom') vendors.add(destination.vendor as TrackingVendor);
    });
  });
  return vendors;
}

/**
 * Install the minimal globals needed before any tag loads.
 * Only `dataLayer`/`gtag` get a stub: the Meta/TikTok/Pinterest/Snapchat
 * snippets guard against an existing global and would never load their
 * library if we pre-created one.
 */
export function installVendorStubs(config: TrackingConfig): void {
  const win = trackingWindow();
  configureTracking(config);
  if (!win) return;
  const vendors = configuredVendors(config);
  const needsDataLayer = vendors.size > 0;
  if (!needsDataLayer) return;

  const dataLayer = ensureDataLayer(win);
  const needsGtag = vendors.has('ga4') || vendors.has('google_ads') || vendors.has('gtm');
  if (needsGtag && !win.gtag) {
    win.gtag = function gtag() {
      // Google's canonical stub: push the arguments object to the data layer.
      // eslint-disable-next-line prefer-rest-params
      dataLayer.push(arguments);
    };
  }

  win.gudpreissTracking = {
    track: (event, payload) => trackEcommerceEvent(event as EcommerceEventName, payload ?? {}),
    getConsent: () => getStoredConsent(),
    getConfig: () => currentConfig,
  };
}

function consentSettings(state: ConsentState): Record<string, string> {
  return {
    ad_storage: state.marketing ? 'granted' : 'denied',
    ad_user_data: state.marketing ? 'granted' : 'denied',
    ad_personalization: state.marketing ? 'granted' : 'denied',
    analytics_storage: state.statistics ? 'granted' : 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    personalization_storage: state.personalization_ai ? 'granted' : 'denied',
  };
}

/**
 * Push Google Consent Mode v2 defaults once, then update on every change.
 * A plain `consent` object is also added to the data layer so custom GTM
 * tags and the debug panel can observe the current state.
 */
export function applyConsentMode(state: ConsentState): void {
  const win = trackingWindow();
  if (!win) return;
  const dataLayer = ensureDataLayer(win);
  const settings = consentSettings(state);

  if (!consentDefaultApplied) {
    const deniedDefaults = {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
      functionality_storage: 'granted',
      security_storage: 'granted',
      personalization_storage: 'denied',
      wait_for_update: 500,
    };
    win.gtag?.('consent', 'default', deniedDefaults);
    dataLayer.push({ event: 'consent', consent: 'default', ...deniedDefaults });
    consentDefaultApplied = true;
  }

  win.gtag?.('consent', 'update', settings);
  dataLayer.push({ event: 'consent', consent: 'update', ...settings });
}

function generateEventId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `evt_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function getLinkedScript(config: TrackingConfig, destination: EventDestination): TrackingScript | undefined {
  if (!destination.script_id) return undefined;
  return config.scripts.find((script) => script.id === destination.script_id);
}

function destinationCategory(config: TrackingConfig, destination: EventDestination) {
  return getLinkedScript(config, destination)?.consent_category ?? 'marketing';
}

function metaPayload(payload: EcommercePayload, custom: Record<string, unknown>): Record<string, unknown> {
  const items = payload.items ?? [];
  return {
    value: payload.value,
    currency: payload.currency,
    content_ids: items.map((item) => item.item_id),
    content_type: 'product',
    contents: items.map((item) => ({ id: item.item_id, quantity: item.quantity, item_price: item.price })),
    num_items: items.reduce((total, item) => total + item.quantity, 0),
    order_id: payload.transaction_id,
    ...custom,
  };
}

function sendToVendor(
  destination: EventDestination,
  event: EcommerceEventName,
  payload: EcommercePayload,
  custom: Record<string, unknown>,
  win: TrackingWindow
): void {
  const names = DEFAULT_EVENT_NAMES[event];
  const vendorName = destination.event_name || names.ga4;

  switch (destination.vendor) {
    case 'ga4':
      win.gtag?.('event', vendorName, { ...payload, ...custom });
      break;
    case 'google_ads':
      win.gtag?.('event', 'conversion', {
        send_to: destination.send_to,
        value: payload.value,
        currency: payload.currency,
        transaction_id: payload.transaction_id,
        event_id: payload.event_id,
        ...custom,
      });
      break;
    case 'meta_pixel': {
      const name = destination.event_name || names.meta;
      win.fbq?.('track', name, metaPayload(payload, custom), { eventID: payload.event_id });
      break;
    }
    case 'tiktok_pixel': {
      const name = destination.event_name || names.tiktok;
      win.ttq?.track?.(name, {
        value: payload.value,
        currency: payload.currency,
        content_id: payload.items?.[0]?.item_id,
        content_type: 'product',
        quantity: payload.items?.reduce((total, item) => total + item.quantity, 0),
        ...custom,
      });
      break;
    }
    case 'linkedin_insight': {
      const conversionId = Number(destination.send_to);
      if (Number.isFinite(conversionId) && conversionId > 0) {
        win.lintrk?.('track', { conversion_id: conversionId });
      }
      break;
    }
    default:
      // Custom destinations only receive the dataLayer push + CustomEvent.
      break;
  }
}

/**
 * Emit a normalized e-commerce event to the data layer, the custom event bus,
 * and every enabled destination whose consent category is granted.
 * Never throws.
 */
export function trackEcommerceEvent(event: EcommerceEventName, payload: EcommercePayload): void {
  const win = trackingWindow();
  if (!win) return;

  try {
    const enriched: EcommercePayload = { ...payload, event_id: payload.event_id || generateEventId() };

    if (event === 'purchase' && enriched.transaction_id) {
      const key = `tracking:event:purchase:${enriched.transaction_id}`;
      try {
        if (window.sessionStorage.getItem(key)) return;
        window.sessionStorage.setItem(key, '1');
      } catch {
        // sessionStorage unavailable (private mode): send it anyway, the
        // vendor-side deduplication still uses event_id.
      }
    }

    const dataLayer = ensureDataLayer(win);
    dataLayer.push({ event, ...enriched });
    window.dispatchEvent(new CustomEvent('gudpreiss:tracking', { detail: { event, payload: enriched } }));

    const consent = getStoredConsent();
    currentConfig.events
      .filter((conversion) => conversion.enabled && conversion.event === event)
      .forEach((conversion: ConversionEvent) => {
        conversion.destinations
          .filter((destination) => destination.enabled)
          .forEach((destination) => {
            const category = destinationCategory(currentConfig, destination);
            if (!isConsentGranted(category, consent)) return;
            try {
              sendToVendor(destination, event, enriched, conversion.custom_params ?? {}, win);
            } catch {
              // A vendor script must never break the storefront.
            }
          });
      });
  } catch {
    // Tracking is best-effort only.
  }
}

export function getEcommercePayloadForOrder(order: {
  order_number: string;
  items: Array<{
    product_id?: string;
    product_name: string;
    sku: string;
    unit_price: number;
    quantity: number;
  }>;
  total_amount: number;
  tax_amount: number;
  shipping_fee: number;
  coupon_code?: string;
}): EcommercePayload {
  return {
    transaction_id: order.order_number,
    value: order.total_amount,
    currency: 'EUR',
    tax: order.tax_amount,
    shipping: order.shipping_fee,
    coupon: order.coupon_code,
    items: order.items.map((item) => ({
      item_id: item.product_id || item.sku,
      item_name: item.product_name,
      price: item.unit_price,
      quantity: item.quantity,
      sku: item.sku,
    })),
  };
}

export function getEcommercePayloadForProduct(product: {
  id: string;
  name: string;
  price: number;
  sku: string;
  brand_name?: string;
  category_name?: string;
}): EcommercePayload {
  return {
    currency: 'EUR',
    value: product.price,
    items: [
      {
        item_id: product.id,
        item_name: product.name,
        price: product.price,
        quantity: 1,
        item_brand: product.brand_name,
        item_category: product.category_name,
        sku: product.sku,
      },
    ],
  };
}
