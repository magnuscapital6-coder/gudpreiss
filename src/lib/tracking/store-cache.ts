import { unstable_cache } from 'next/cache';
import { getTrackingConfig } from '@/lib/tracking/store';

export const TRACKING_CACHE_TAG = 'tracking-config';

/**
 * Cached reader used by the root layout so the storefront stays static.
 * Invalidate with `revalidateTag(TRACKING_CACHE_TAG)` after an admin save.
 */
export const getTrackingConfigCached = unstable_cache(getTrackingConfig, ['tracking-config'], {
  tags: [TRACKING_CACHE_TAG],
  revalidate: 300,
});
