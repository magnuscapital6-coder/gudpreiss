import { getSettingsValue, setSettingsValue } from '@/lib/db/db-provider';
import { EMPTY_TRACKING_CONFIG, type TrackingConfig } from '@/types/tracking';

export const TRACKING_SETTINGS_KEY = 'tracking_config';

function normalizeConfig(stored: Partial<TrackingConfig> | null): TrackingConfig {
  if (!stored || !Array.isArray(stored.scripts)) return { ...EMPTY_TRACKING_CONFIG };
  return {
    version: Number(stored.version) || 0,
    updated_at: stored.updated_at || EMPTY_TRACKING_CONFIG.updated_at,
    scripts: stored.scripts,
    events: Array.isArray(stored.events) ? stored.events : [],
    audit: Array.isArray(stored.audit) ? stored.audit : [],
  };
}

/** Read the tracking configuration. Never throws: falls back to an empty config. */
export async function getTrackingConfig(): Promise<TrackingConfig> {
  const stored = await getSettingsValue<Partial<TrackingConfig> | null>(TRACKING_SETTINGS_KEY, null);
  return normalizeConfig(stored);
}

export async function saveTrackingConfig(config: TrackingConfig): Promise<void> {
  await setSettingsValue(TRACKING_SETTINGS_KEY, config);
}
