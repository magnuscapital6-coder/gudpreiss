import { describe, expect, it } from 'vitest';
import { applySave, isAuditOperation, summarizeOperation } from '@/lib/tracking/save';
import { EMPTY_TRACKING_CONFIG, type TrackingConfig, type TrackingScript } from '@/types/tracking';

const script: TrackingScript = {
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
};

const config = (overrides: Partial<TrackingConfig> = {}): TrackingConfig => ({
  ...EMPTY_TRACKING_CONFIG,
  ...overrides,
});

describe('applySave', () => {
  it('rejects a stale version', () => {
    expect(() =>
      applySave(config({ version: 2 }), config({ version: 2 }), 1, { action: 'update', target: 'x' }, 'a@b.c')
    ).toThrow('VERSION_CONFLICT');
  });

  it('increments the version and appends an audit entry', () => {
    const next = applySave(config(), config({ scripts: [script] }), 0, { action: 'create', target: 'GA4' }, 'a@b.c');
    expect(next.version).toBe(1);
    expect(next.scripts).toHaveLength(1);
    expect(next.audit[0]).toMatchObject({ actor: 'a@b.c', action: 'create', target: 'GA4' });
  });

  it('caps the audit log at 200 entries', () => {
    const stored = config({
      version: 1,
      audit: Array.from({ length: 200 }, (_, index) => ({
        id: `aud_${index}`,
        timestamp: '2026-01-01T00:00:00.000Z',
        actor: 'a@b.c',
        action: 'update' as const,
        target: 'x',
      })),
    });
    const next = applySave(stored, stored, 1, { action: 'update', target: 'x' }, 'a@b.c');
    expect(next.audit).toHaveLength(200);
    expect(next.audit[0].id).not.toBe('aud_0');
  });
});

describe('summarizeOperation', () => {
  it('describes added scripts', () => {
    const operation = summarizeOperation(config(), config({ scripts: [script] }));
    expect(operation.summary).toContain('1 hinzugefügt');
  });

  it('validates operation payloads', () => {
    expect(isAuditOperation({ action: 'create', target: 'GA4' })).toBe(true);
    expect(isAuditOperation({ action: 'hack', target: 'GA4' })).toBe(false);
    expect(isAuditOperation({ action: 'create' })).toBe(false);
  });
});
