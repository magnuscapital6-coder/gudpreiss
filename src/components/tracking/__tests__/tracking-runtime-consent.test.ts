// @vitest-environment jsdom
import { describe, it, expect, beforeAll, beforeEach } from 'vitest';
import { TrackingInjector } from '@/lib/tracking/inject';
import { acceptAllConsent } from '@/lib/privacy/consent-store';
import type { ConsentState } from '@/types/privacy';
import type { TrackingConfig } from '@/types/tracking';

// Mirrors the wiring in TrackingRuntime: the runtime listens for the consent
// event the banner dispatches and immediately re-syncs the injector.
const config: TrackingConfig = {
  version: 1,
  updated_at: '2026-12-06T00:00:00.000Z',
  audit: [],
  events: [],
  scripts: [
    {
      id: 'scr-ads',
      name: 'Google Ads',
      enabled: true,
      vendor: 'google_ads',
      placement: 'head',
      consent_category: 'marketing',
      pages: { mode: 'all', patterns: [] },
      devices: 'all',
      order: 0,
      settings: { conversion_id: 'AW-18581519328' },
      created_at: '2026-12-06T00:00:00.000Z',
      updated_at: '2026-12-06T00:00:00.000Z',
    },
  ],
};

function gtagScripts(): HTMLScriptElement[] {
  return Array.from(document.querySelectorAll('script')).filter((script) =>
    (script.src || '').includes('googletagmanager.com/gtag/js')
  );
}

describe('consent event immediately loads gtag', () => {
  let injector: TrackingInjector;

  beforeAll(() => {
    const store = new Map<string, string>();
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      value: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => { store.set(key, String(value)); },
        removeItem: (key: string) => { store.delete(key); },
        clear: () => { store.clear(); },
      },
    });
    injector = new TrackingInjector();
  });

  beforeEach(() => {
    injector.reset();
    window.localStorage.clear();
    document.cookie = 'gudpreiss_dsgvo_consent=; max-age=0; path=/';
  });

  it('injects gtag on accept without a navigation', () => {
    const onConsent = (event: Event) => {
      const consent = (event as CustomEvent<ConsentState>).detail;
      injector.sync(config, { pathname: '/', consent });
    };
    window.addEventListener('gudpreiss:consent-changed', onConsent);

    // Initial sync with denied marketing consent loads nothing.
    injector.sync(config, { pathname: '/', consent: { marketing: false } as ConsentState });
    expect(gtagScripts()).toHaveLength(0);

    // "Alle akzeptieren" dispatches the event; the runtime syncs at once.
    acceptAllConsent();

    expect(gtagScripts()).toHaveLength(1);
    window.removeEventListener('gudpreiss:consent-changed', onConsent);
  });
});
