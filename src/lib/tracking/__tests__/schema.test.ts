import { describe, expect, it } from 'vitest';
import { EMPTY_TRACKING_CONFIG } from '@/types/tracking';
import { trackingConfigSchema } from '@/lib/tracking/schema';

const baseScript = {
  id: 'scr_1',
  name: 'GA4',
  enabled: true,
  vendor: 'ga4' as const,
  placement: 'head' as const,
  consent_category: 'statistics' as const,
  pages: { mode: 'all' as const, patterns: [] },
  devices: 'all' as const,
  order: 0,
  settings: { measurement_id: 'G-ABC123' },
  created_at: '2026-01-01T00:00:00.000Z',
  updated_at: '2026-01-01T00:00:00.000Z',
};

describe('trackingConfigSchema', () => {
  it('accepts a valid config', () => {
    const result = trackingConfigSchema.safeParse({
      ...EMPTY_TRACKING_CONFIG,
      scripts: [baseScript],
    });
    expect(result.success).toBe(true);
  });

  it('rejects an enabled GA4 script with an invalid id', () => {
    const result = trackingConfigSchema.safeParse({
      ...EMPTY_TRACKING_CONFIG,
      scripts: [{ ...baseScript, settings: { measurement_id: 'nope' } }],
    });
    expect(result.success).toBe(false);
  });

  it('accepts an incomplete disabled draft', () => {
    const result = trackingConfigSchema.safeParse({
      ...EMPTY_TRACKING_CONFIG,
      scripts: [{ ...baseScript, enabled: false, settings: {} }],
    });
    expect(result.success).toBe(true);
  });

  it('rejects a javascript: external src', () => {
    const result = trackingConfigSchema.safeParse({
      ...EMPTY_TRACKING_CONFIG,
      scripts: [
        {
          ...baseScript,
          vendor: 'custom_external' as const,
          enabled: true,
          settings: {},
          custom: { src: 'javascript:alert(1)' },
        },
      ],
    });
    expect(result.success).toBe(false);
  });

  it('rejects include rules without patterns', () => {
    const result = trackingConfigSchema.safeParse({
      ...EMPTY_TRACKING_CONFIG,
      scripts: [{ ...baseScript, pages: { mode: 'include', patterns: [] } }],
    });
    expect(result.success).toBe(false);
  });

  it('rejects duplicate script ids', () => {
    const result = trackingConfigSchema.safeParse({
      ...EMPTY_TRACKING_CONFIG,
      scripts: [baseScript, { ...baseScript, name: 'GA4 bis' }],
    });
    expect(result.success).toBe(false);
  });
});
