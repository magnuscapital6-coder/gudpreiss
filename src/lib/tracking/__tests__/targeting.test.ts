import { describe, expect, it } from 'vitest';
import { DEFAULT_CONSENT_STATE } from '@/lib/privacy/consent-store';
import {
  getInactiveReason,
  globToRegExp,
  isConsentGranted,
  isScheduleActive,
  matchDevice,
  matchPageRule,
} from '@/lib/tracking/targeting';
import type { TrackingScript } from '@/types/tracking';

const baseScript: TrackingScript = {
  id: 's',
  name: 'X',
  enabled: true,
  vendor: 'ga4',
  placement: 'head',
  consent_category: 'marketing',
  pages: { mode: 'all', patterns: [] },
  devices: 'all',
  order: 0,
  settings: {},
  created_at: '',
  updated_at: '',
};

describe('targeting', () => {
  it('matches include globs', () => {
    expect(matchPageRule('/checkout/success', { mode: 'include', patterns: ['/checkout/*'] })).toBe(true);
    expect(matchPageRule('/shop/a/b', { mode: 'include', patterns: ['/shop/*'] })).toBe(false);
    expect(matchPageRule('/shop/a/b', { mode: 'include', patterns: ['/shop/**'] })).toBe(true);
  });

  it('honours exclude rules', () => {
    expect(matchPageRule('/admin', { mode: 'exclude', patterns: ['/admin/**'] })).toBe(false);
    expect(matchPageRule('/shop', { mode: 'exclude', patterns: ['/admin/**'] })).toBe(true);
  });

  it('escapes regex special characters in patterns', () => {
    expect(globToRegExp('/shop?x=1').test('/shop?x=1')).toBe(true);
    expect(globToRegExp('/shop?x=1').test('/shopax=1')).toBe(false);
  });

  it('detects devices from user agent', () => {
    expect(matchDevice('mobile', 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)')).toBe(true);
    expect(matchDevice('desktop', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)')).toBe(true);
    expect(matchDevice('tablet', 'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)')).toBe(true);
  });

  it('checks schedules', () => {
    expect(isScheduleActive({ from: '2026-01-01T00:00:00.000Z' }, new Date('2026-06-01T00:00:00.000Z'))).toBe(true);
    expect(isScheduleActive({ from: '2026-07-01T00:00:00.000Z' }, new Date('2026-06-01T00:00:00.000Z'))).toBe(false);
    expect(isScheduleActive({ until: '2026-01-01T00:00:00.000Z' }, new Date('2026-06-01T00:00:00.000Z'))).toBe(false);
    expect(isScheduleActive(undefined, new Date('2026-06-01T00:00:00.000Z'))).toBe(true);
  });

  it('gates categories on consent', () => {
    expect(isConsentGranted('necessary', DEFAULT_CONSENT_STATE)).toBe(true);
    expect(isConsentGranted('statistics', DEFAULT_CONSENT_STATE)).toBe(false);
    expect(isConsentGranted('statistics', { ...DEFAULT_CONSENT_STATE, statistics: true })).toBe(true);
  });

  it('returns a human-readable inactive reason', () => {
    expect(getInactiveReason(baseScript, { pathname: '/', consent: DEFAULT_CONSENT_STATE })).toBe('consent');
    expect(
      getInactiveReason(
        { ...baseScript, consent_category: 'necessary', pages: { mode: 'include', patterns: ['/shop/**'] } },
        { pathname: '/', consent: DEFAULT_CONSENT_STATE }
      )
    ).toBe('page');
    expect(getInactiveReason({ ...baseScript, enabled: false }, { pathname: '/', consent: DEFAULT_CONSENT_STATE })).toBe(
      'disabled'
    );
  });
});
