// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { DEFAULT_CONSENT_STATE } from '@/lib/privacy/consent-store';
import { TrackingInjector } from '@/lib/tracking/inject';
import type { TrackingConfig, TrackingScript } from '@/types/tracking';

const script = (overrides: Partial<TrackingScript> = {}): TrackingScript => ({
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
  ...overrides,
});

const config = (scripts: TrackingScript[]): TrackingConfig => ({
  version: 1,
  updated_at: '2026-01-01T00:00:00.000Z',
  scripts,
  events: [],
  audit: [],
});

describe('TrackingInjector', () => {
  beforeEach(() => {
    document.head.innerHTML = '';
    document.body.innerHTML = '';
  });

  it('does not inject a statistics script without consent', () => {
    const injector = new TrackingInjector();
    const result = injector.sync(config([script()]), { pathname: '/', consent: DEFAULT_CONSENT_STATE });
    expect(result.injectedIds).toEqual([]);
    expect(result.blocked[0]).toMatchObject({ reason: 'consent' });
    expect(document.querySelector('script[data-tracking-id="s1"]')).toBeNull();
  });

  it('injects loader and inline config once consent is granted', () => {
    const injector = new TrackingInjector();
    injector.sync(config([script()]), {
      pathname: '/',
      consent: { ...DEFAULT_CONSENT_STATE, statistics: true },
    });
    const nodes = document.querySelectorAll('script[data-tracking-id="s1"]');
    expect(nodes).toHaveLength(2);
    expect((nodes[0] as HTMLScriptElement).src).toContain('G-ABC123');
    expect((nodes[1] as HTMLScriptElement).textContent).toContain('gtag');
  });

  it('never injects duplicates', () => {
    const injector = new TrackingInjector();
    const granted = { ...DEFAULT_CONSENT_STATE, statistics: true };
    injector.sync(config([script()]), { pathname: '/', consent: granted });
    injector.sync(config([script()]), { pathname: '/', consent: granted });
    expect(document.querySelectorAll('script[data-tracking-id="s1"]')).toHaveLength(2);
  });

  it('removes scripts that no longer match the page', () => {
    const injector = new TrackingInjector();
    const granted = { ...DEFAULT_CONSENT_STATE, statistics: true };
    injector.sync(config([script({ pages: { mode: 'include', patterns: ['/checkout/**'] } })]), {
      pathname: '/checkout',
      consent: granted,
    });
    expect(document.querySelector('script[data-tracking-id="s1"]')).not.toBeNull();
    injector.sync(config([script({ pages: { mode: 'include', patterns: ['/checkout/**'] } })]), {
      pathname: '/shop',
      consent: granted,
    });
    expect(document.querySelector('script[data-tracking-id="s1"]')).toBeNull();
  });

  it('keeps body_start scripts in configured order', () => {
    const injector = new TrackingInjector();
    const granted = { ...DEFAULT_CONSENT_STATE };
    injector.sync(
      config([
        script({ id: 'a', name: 'A', vendor: 'custom_html', placement: 'body_start', consent_category: 'necessary', settings: {}, custom: { code: 'window.a=1' } }),
        script({ id: 'b', name: 'B', vendor: 'custom_html', placement: 'body_start', consent_category: 'necessary', settings: {}, custom: { code: 'window.b=1' } }),
      ]),
      { pathname: '/', consent: granted }
    );
    const ids = Array.from(document.body.querySelectorAll('script[data-tracking-id]')).map(
      (node) => (node as HTMLScriptElement).dataset.trackingId
    );
    expect(ids).toEqual(['a', 'b']);
  });
});
