import type { ConsentState } from '@/types/privacy';
import type {
  TrackingCategory,
  TrackingDevice,
  TrackingPageRule,
  TrackingScript,
} from '@/types/tracking';

function escapeRegExp(value: string): string {
  return value.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Convert a page glob to a RegExp.
 * `*` matches within one path segment, `**` matches across segments.
 */
export function globToRegExp(pattern: string): RegExp {
  let source = '^';
  for (let index = 0; index < pattern.length; index += 1) {
    const char = pattern[index];
    if (char === '*') {
      if (pattern[index + 1] === '*') {
        index += 1;
        if (index === pattern.length - 1 && source.endsWith('/')) {
          // `/admin/**` should also match `/admin`.
          source = `${source.slice(0, -1)}(?:/.*)?`;
        } else {
          source += '.*';
        }
      } else {
        source += '[^/]*';
      }
    } else {
      source += escapeRegExp(char);
    }
  }
  return new RegExp(`${source}$`);
}

export function matchPageRule(pathname: string, rule: TrackingPageRule): boolean {
  if (rule.mode === 'all') return true;
  const matches = rule.patterns.some((pattern) => globToRegExp(pattern).test(pathname));
  return rule.mode === 'include' ? matches : !matches;
}

export function getDeviceType(ua?: string): 'desktop' | 'tablet' | 'mobile' {
  const userAgent =
    ua ?? (typeof navigator !== 'undefined' && typeof navigator.userAgent === 'string' ? navigator.userAgent : '');
  if (/iPad|Tablet|PlayBook|Silk|(Android(?!.*Mobile))/i.test(userAgent)) return 'tablet';
  if (/Mobi|Android|iPhone|iPod|Windows Phone/i.test(userAgent)) return 'mobile';
  return 'desktop';
}

export function matchDevice(device: TrackingDevice, ua?: string): boolean {
  return device === 'all' || getDeviceType(ua) === device;
}

export function isScheduleActive(
  schedule?: { from?: string; until?: string },
  now: Date = new Date()
): boolean {
  if (!schedule) return true;
  const timestamp = now.getTime();
  if (schedule.from) {
    const from = new Date(schedule.from).getTime();
    if (!Number.isNaN(from) && timestamp < from) return false;
  }
  if (schedule.until) {
    const until = new Date(schedule.until).getTime();
    if (!Number.isNaN(until) && timestamp > until) return false;
  }
  return true;
}

export function isConsentGranted(category: TrackingCategory, state: ConsentState): boolean {
  if (category === 'necessary') return true;
  return Boolean(state[category]);
}

export type InactiveReason = 'disabled' | 'page' | 'device' | 'schedule' | 'consent';

/**
 * Return why a script must not load on the current page, or `null` if it can.
 */
export function getInactiveReason(
  script: TrackingScript,
  context: { pathname: string; consent: ConsentState; ua?: string; now?: Date }
): InactiveReason | null {
  if (!script.enabled) return 'disabled';
  if (!matchPageRule(context.pathname, script.pages)) return 'page';
  if (!matchDevice(script.devices, context.ua)) return 'device';
  if (!isScheduleActive(script.schedule, context.now)) return 'schedule';
  if (!isConsentGranted(script.consent_category, context.consent)) return 'consent';
  return null;
}
