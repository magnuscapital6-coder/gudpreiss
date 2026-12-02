import { beforeEach, describe, expect, it, vi } from 'vitest';

const { getSettingsValue, setSettingsValue } = vi.hoisted(() => ({
  getSettingsValue: vi.fn(),
  setSettingsValue: vi.fn(),
}));
vi.mock('@/lib/db/db-provider', () => ({ getSettingsValue, setSettingsValue }));

import { getTrackingConfig, saveTrackingConfig } from '@/lib/tracking/store';

describe('tracking store', () => {
  beforeEach(() => vi.clearAllMocks());

  it('returns an empty config when nothing is stored', async () => {
    getSettingsValue.mockResolvedValue(null);
    const config = await getTrackingConfig();
    expect(config.scripts).toEqual([]);
    expect(config.version).toBe(0);
  });

  it('tolerates a partially stored config', async () => {
    getSettingsValue.mockResolvedValue({ version: 4, scripts: [] });
    const config = await getTrackingConfig();
    expect(config.version).toBe(4);
    expect(config.events).toEqual([]);
    expect(config.audit).toEqual([]);
  });

  it('persists the config through the settings helper', async () => {
    await saveTrackingConfig({
      version: 2,
      updated_at: '2026-01-01T00:00:00.000Z',
      scripts: [],
      events: [],
      audit: [],
    });
    expect(setSettingsValue).toHaveBeenCalledWith(
      'tracking_config',
      expect.objectContaining({ version: 2 })
    );
  });
});
