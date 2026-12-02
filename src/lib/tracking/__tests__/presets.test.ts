import { describe, expect, it } from 'vitest';
import { buildScript, createScriptDraft, getPresetFields, PRESETS } from '@/lib/tracking/presets';
import type { TrackingScript, TrackingVendor } from '@/types/tracking';

const base: Omit<TrackingScript, 'vendor' | 'settings'> = {
  id: 's',
  name: 'S',
  enabled: true,
  placement: 'head',
  consent_category: 'statistics',
  pages: { mode: 'all', patterns: [] },
  devices: 'all',
  order: 0,
  created_at: '',
  updated_at: '',
};

describe('buildScript', () => {
  it('builds a GA4 tag', () => {
    const out = buildScript({ ...base, vendor: 'ga4', settings: { measurement_id: 'G-ABC123' } });
    expect(out.src).toContain('googletagmanager.com/gtag/js');
    expect(out.src).toContain('G-ABC123');
    expect(out.code).toContain('gtag(\'config\', "G-ABC123")');
  });

  it('builds a Google Ads tag', () => {
    const out = buildScript({ ...base, vendor: 'google_ads', settings: { conversion_id: 'AW-123456' } });
    expect(out.src).toContain('googletagmanager.com/gtag/js?id=AW-123456');
    expect(out.code).toContain('gtag(\'config\', "AW-123456")');
  });

  it('builds a GTM tag', () => {
    const out = buildScript({ ...base, vendor: 'gtm', settings: { container_id: 'GTM-XYZ' } });
    expect(out.src).toContain('gtm.js?id=GTM-XYZ');
    expect(out.code).toContain("'gtm.start'");
  });

  it('builds a Meta Pixel tag', () => {
    const out = buildScript({ ...base, vendor: 'meta_pixel', settings: { pixel_id: '123456' } });
    expect(out.code).toContain("fbq('init', \"123456\")");
    expect(out.code).toContain("fbq('track', 'PageView')");
  });

  it('builds vendor-specific tags', () => {
    const cases: Array<[TrackingVendor, Record<string, string>, string]> = [
      ['tiktok_pixel', { pixel_id: 'CABC123' }, "ttq.load(\"CABC123\")"],
      ['linkedin_insight', { partner_id: '12345' }, 'li.lms-analytics/insight.min.js'],
      ['microsoft_clarity', { project_id: 'abc123' }, '"clarity"'],
      ['hotjar', { site_id: '98765' }, 'hjid:98765'],
      ['pinterest_tag', { tag_id: '5555' }, "pintrk('load', \"5555\")"],
      ['snapchat_pixel', { pixel_id: 'abc-123' }, "snaptr('init', \"abc-123\")"],
    ];
    for (const [vendor, settings, expected] of cases) {
      const out = buildScript({ ...base, vendor, settings });
      expect(out.code, vendor).toContain(expected);
    }
  });

  it('does not interpolate HTML into custom code', () => {
    const out = buildScript({
      ...base,
      vendor: 'custom_html',
      settings: {},
      custom: { code: 'console.log("</script>")' },
    });
    expect(out.code).toBe('console.log("</script>")');
  });

  it('returns custom external attributes', () => {
    const out = buildScript({
      ...base,
      vendor: 'custom_external',
      settings: {},
      custom: { src: 'https://example.com/a.js', async: true, attributes: { 'data-cookieconsent': 'statistics' } },
    });
    expect(out.src).toBe('https://example.com/a.js');
    expect(out.async).toBe(true);
    expect(out.attributes).toEqual({ 'data-cookieconsent': 'statistics' });
  });
});

describe('presets metadata', () => {
  it('exposes fields for every vendor', () => {
    for (const vendor of Object.keys(PRESETS) as TrackingVendor[]) {
      expect(getPresetFields(vendor).length, vendor).toBeGreaterThan(0);
    }
  });

  it('creates a disabled draft with vendor defaults', () => {
    const draft = createScriptDraft('meta_pixel', 'scr_1');
    expect(draft.enabled).toBe(false);
    expect(draft.vendor).toBe('meta_pixel');
    expect(draft.consent_category).toBe('marketing');
    expect(draft.placement).toBe('head');
  });
});
