# Gestionnaire de scripts & tracking — Plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Permettre à un admin/manager d'ajouter, cibler, activer et mesurer des scripts de tracking (Google, Meta, TikTok, custom…) depuis le dashboard, sans redéploiement.

**Architecture:** Config JSON stockée dans la table `settings` existante, lue dans le root layout via `unstable_cache`, injectée côté client par un runtime consent-first. Les événements e-commerce sont normalisés et envoyés aux vendors configurés.

**Tech Stack:** Next.js 14 App Router, React 18, TypeScript, Tailwind, Zod, Vitest, Playwright.

## Global Constraints

- Aucune migration SQL : utiliser la clé `settings.key = 'tracking_config'`.
- Écriture service-role uniquement ; lecture publique.
- Rôles autorisés : `admin` et `manager` (`getServerSession().isAdmin`).
- Tout script non `necessary` est bloqué tant que sa catégorie de consentement n'est pas accordée.
- Google Consent Mode v2 : `ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage` en `denied` par défaut.
- Aucune donnée personnelle dans les événements.
- Limites : 50 scripts, 30 événements, 100 Ko par script, 500 Ko au total.
- L'UI admin est en allemand.
- Ne jamais casser le storefront si la config est absente/invalide ou la base indisponible.
- Vérifications obligatoires : `npm run typecheck`, `npm run test:unit`.

---

### Task 1: Types et schéma de validation

**Files:**
- Create: `src/types/tracking.ts`
- Create: `src/lib/tracking/schema.ts`
- Test: `src/lib/tracking/__tests__/schema.test.ts`

**Interfaces:**
- Produces: `TrackingConfig`, `TrackingScript`, `ConversionEvent`, `AuditEntry`, `EMPTY_TRACKING_CONFIG`, `trackingConfigSchema`, `validateTrackingConfig(input): TrackingConfig`.

- [ ] **Step 1: Write the failing test**

```ts
import { describe, expect, it } from 'vitest';
import { EMPTY_TRACKING_CONFIG, trackingConfigSchema } from '@/lib/tracking/schema';

const baseScript = {
  id: 'scr_1',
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
      scripts: [{
        ...baseScript,
        vendor: 'custom_external',
        enabled: true,
        settings: {},
        custom: { src: 'javascript:alert(1)' },
      }],
    });
    expect(result.success).toBe(false);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/lib/tracking/__tests__/schema.test.ts`
Expected: FAIL with `Cannot find module '@/lib/tracking/schema'`.

- [ ] **Step 3: Implement types**

Create `src/types/tracking.ts` with exactly the types from the spec (§5), including `EMPTY_TRACKING_CONFIG` with `updated_at: '1970-01-01T00:00:00.000Z'`.

- [ ] **Step 4: Implement schema**

Create `src/lib/tracking/schema.ts`. Use Zod. Validate IDs only when `enabled === true`. Export:

```ts
import { z } from 'zod';
import type { TrackingConfig } from '@/types/tracking';

export const trackingConfigSchema = z.object({
  version: z.number().int().min(0),
  updated_at: z.string().datetime(),
  scripts: z.array(trackingScriptSchema).max(50),
  events: z.array(conversionEventSchema).max(30),
  audit: z.array(auditEntrySchema).max(200),
});

export function validateTrackingConfig(input: unknown): TrackingConfig {
  return trackingConfigSchema.parse(input) as TrackingConfig;
}
```

`trackingScriptSchema` must:
- use `z.enum` for vendor, placement, category, device, page mode ;
- validate `settings` values as `string | number | boolean` ;
- enforce `custom.code` max 100000 and `custom.src` HTTPS/relative when enabled ;
- enforce `pages.patterns` non-empty for `include`/`exclude` ;
- use `superRefine` to check vendor-specific IDs only for enabled scripts:
  - `ga4`: `/^G-[A-Z0-9]+$/`
  - `google_ads`: `/^AW-[0-9]+$/`
  - `gtm`: `/^GTM-[A-Z0-9]+$/`
  - `meta_pixel`, `tiktok_pixel`, `snapchat_pixel`: `/^[0-9]+$/`
  - `linkedin_insight`: `/^[0-9]+$/`
  - `microsoft_clarity`: `/^[a-z0-9]+$/i`
  - `hotjar`: `/^[0-9]+$/`
  - `pinterest_tag`: `/^[0-9]+$/`

- [ ] **Step 5: Run tests**

Run: `npx vitest run src/lib/tracking/__tests__/schema.test.ts`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/types/tracking.ts src/lib/tracking/schema.ts src/lib/tracking/__tests__/schema.test.ts
git commit -m "feat(tracking): add config types and zod schema"
```

---

### Task 2: Stockage clé/valeur et cache

**Files:**
- Modify: `src/lib/db/db-provider.ts` (add helpers near `getStoreSettings`)
- Create: `src/lib/tracking/store.ts`
- Test: `src/lib/tracking/__tests__/store.test.ts`

**Interfaces:**
- Consumes: `EMPTY_TRACKING_CONFIG`.
- Produces: `getSettingsValue`, `setSettingsValue`, `getTrackingConfig`, `getTrackingConfigCached`, `saveTrackingConfig`.

- [ ] **Step 1: Write the failing test**

```ts
import { describe, expect, it, vi, beforeEach } from 'vitest';

const getSettingsValue = vi.fn();
const setSettingsValue = vi.fn();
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

  it('persists the config through the settings helper', async () => {
    await saveTrackingConfig({ version: 2, updated_at: '2026-01-01T00:00:00.000Z', scripts: [], events: [], audit: [] });
    expect(setSettingsValue).toHaveBeenCalledWith('tracking_config', expect.objectContaining({ version: 2 }));
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/lib/tracking/__tests__/store.test.ts`
Expected: FAIL (`Cannot find module '@/lib/tracking/store'`).

- [ ] **Step 3: Add generic settings helpers**

In `src/lib/db/db-provider.ts`:

```ts
export async function getSettingsValue<T>(key: string, fallback: T): Promise<T> {
  const client = getDataClient();
  if (!client) return fallback;
  try {
    const { data, error } = await withTimeout(
      client.from('settings').select('value_json').eq('key', key).maybeSingle(),
      2000
    );
    if (error || !data?.value_json) return fallback;
    return data.value_json as T;
  } catch (err) {
    logSupabaseError(`settings.${key}.select`, err);
    return fallback;
  }
}

export async function setSettingsValue<T>(key: string, value: T): Promise<void> {
  const client = getAdminClient();
  if (!client) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY fehlt: Schreibzugriff auf Einstellungen nicht möglich.');
  }
  const { error } = await client.from('settings').upsert(
    [{ key, value_json: value as unknown as Record<string, unknown>, updated_at: new Date().toISOString() }],
    { onConflict: 'key' }
  );
  if (error) throw new Error(error.message);
}
```

- [ ] **Step 4: Implement store**

Create `src/lib/tracking/store.ts`:

```ts
import { unstable_cache } from 'next/cache';
import { getSettingsValue, setSettingsValue } from '@/lib/db/db-provider';
import { EMPTY_TRACKING_CONFIG, type TrackingConfig } from '@/types/tracking';

const KEY = 'tracking_config';

export async function getTrackingConfig(): Promise<TrackingConfig> {
  const stored = await getSettingsValue<TrackingConfig | null>(KEY, null);
  if (!stored || !Array.isArray(stored.scripts)) return { ...EMPTY_TRACKING_CONFIG };
  return {
    version: Number(stored.version) || 0,
    updated_at: stored.updated_at || EMPTY_TRACKING_CONFIG.updated_at,
    scripts: stored.scripts,
    events: Array.isArray(stored.events) ? stored.events : [],
    audit: Array.isArray(stored.audit) ? stored.audit : [],
  };
}

export const getTrackingConfigCached = unstable_cache(
  getTrackingConfig,
  ['tracking-config'],
  { tags: ['tracking-config'], revalidate: 300 }
);

export async function saveTrackingConfig(config: TrackingConfig): Promise<void> {
  await setSettingsValue(KEY, config);
}
```

- [ ] **Step 5: Run tests**

Run: `npx vitest run src/lib/tracking/__tests__/store.test.ts`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/lib/db/db-provider.ts src/lib/tracking/store.ts src/lib/tracking/__tests__/store.test.ts
git commit -m "feat(tracking): persist config in settings with cached reader"
```

---

### Task 3: Ciblage pages, appareils, planning, consentement

**Files:**
- Create: `src/lib/tracking/targeting.ts`
- Test: `src/lib/tracking/__tests__/targeting.test.ts`

**Interfaces:**
- Produces:
  - `matchPageRule(pathname: string, rule: TrackingPageRule): boolean`
  - `getDeviceType(ua?: string): 'desktop' | 'tablet' | 'mobile'`
  - `matchDevice(device: TrackingDevice, ua?: string): boolean`
  - `isScheduleActive(schedule?: { from?: string; until?: string }, now?: Date): boolean`
  - `isConsentGranted(category: TrackingCategory, state: ConsentState): boolean`
  - `getInactiveReason(script: TrackingScript, ctx: { pathname: string; consent: ConsentState; ua?: string; now?: Date }): string | null`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, expect, it } from 'vitest';
import { matchPageRule, matchDevice, isScheduleActive, isConsentGranted, getInactiveReason } from '@/lib/tracking/targeting';
import { DEFAULT_CONSENT_STATE } from '@/lib/privacy/consent-store';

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

  it('detects devices from user agent', () => {
    expect(matchDevice('mobile', 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)')).toBe(true);
    expect(matchDevice('desktop', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)')).toBe(true);
  });

  it('checks schedules', () => {
    expect(isScheduleActive({ from: '2026-01-01T00:00:00.000Z' }, new Date('2026-06-01T00:00:00.000Z'))).toBe(true);
    expect(isScheduleActive({ from: '2026-07-01T00:00:00.000Z' }, new Date('2026-06-01T00:00:00.000Z'))).toBe(false);
  });

  it('gates categories on consent', () => {
    expect(isConsentGranted('necessary', DEFAULT_CONSENT_STATE)).toBe(true);
    expect(isConsentGranted('statistics', DEFAULT_CONSENT_STATE)).toBe(false);
    expect(isConsentGranted('statistics', { ...DEFAULT_CONSENT_STATE, statistics: true })).toBe(true);
  });

  it('returns a human-readable inactive reason', () => {
    const reason = getInactiveReason({
      id: 's', name: 'X', enabled: true, vendor: 'ga4', placement: 'head',
      consent_category: 'marketing', pages: { mode: 'all', patterns: [] }, devices: 'all',
      order: 0, settings: {}, created_at: '', updated_at: '',
    }, { pathname: '/', consent: DEFAULT_CONSENT_STATE });
    expect(reason).toBe('consent');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/lib/tracking/__tests__/targeting.test.ts`
Expected: FAIL (module missing).

- [ ] **Step 3: Implement**

Create `src/lib/tracking/targeting.ts`:

```ts
import type { ConsentState } from '@/types/privacy';
import type { TrackingCategory, TrackingDevice, TrackingPageRule, TrackingScript } from '@/types/tracking';

function globToRegExp(pattern: string): RegExp {
  const escaped = pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
  const withGlob = escaped.replace(/\*\*/g, '§§').replace(/\*/g, '[^/]*').replace(/§§/g, '.*');
  return new RegExp(`^${withGlob}$`);
}

export function matchPageRule(pathname: string, rule: TrackingPageRule): boolean {
  if (rule.mode === 'all') return true;
  const matches = rule.patterns.some((p) => globToRegExp(p).test(pathname));
  return rule.mode === 'include' ? matches : !matches;
}

export function getDeviceType(ua = typeof navigator !== 'undefined' ? navigator.userAgent : ''): 'desktop' | 'tablet' | 'mobile' {
  if (/iPad|Tablet|PlayBook|Silk|(Android(?!.*Mobile))/i.test(ua)) return 'tablet';
  if (/Mobi|Android|iPhone|iPod|Windows Phone/i.test(ua)) return 'mobile';
  return 'desktop';
}

export function matchDevice(device: TrackingDevice, ua?: string): boolean {
  return device === 'all' || getDeviceType(ua) === device;
}

export function isScheduleActive(schedule?: { from?: string; until?: string }, now = new Date()): boolean {
  if (!schedule) return true;
  const t = now.getTime();
  if (schedule.from && t < new Date(schedule.from).getTime()) return false;
  if (schedule.until && t > new Date(schedule.until).getTime()) return false;
  return true;
}

export function isConsentGranted(category: TrackingCategory, state: ConsentState): boolean {
  if (category === 'necessary') return true;
  return Boolean(state[category]);
}

export function getInactiveReason(
  script: TrackingScript,
  ctx: { pathname: string; consent: ConsentState; ua?: string; now?: Date }
): string | null {
  if (!script.enabled) return 'disabled';
  if (!matchPageRule(ctx.pathname, script.pages)) return 'page';
  if (!matchDevice(script.devices, ctx.ua)) return 'device';
  if (!isScheduleActive(script.schedule, ctx.now)) return 'schedule';
  if (!isConsentGranted(script.consent_category, ctx.consent)) return 'consent';
  return null;
}
```

- [ ] **Step 4: Run tests**

Run: `npx vitest run src/lib/tracking/__tests__/targeting.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/tracking/targeting.ts src/lib/tracking/__tests__/targeting.test.ts
git commit -m "feat(tracking): add page, device, schedule and consent targeting"
```

---

### Task 4: Presets vendors et génération des snippets

**Files:**
- Create: `src/lib/tracking/presets.ts`
- Test: `src/lib/tracking/__tests__/presets.test.ts`

**Interfaces:**
- Produces:
  - `type InjectedScript = { src?: string; code?: string; async?: boolean; defer?: boolean; attributes?: Record<string, string> }`
  - `PRESETS: Record<TrackingVendor, PresetDefinition>`
  - `buildScript(script: TrackingScript): InjectedScript`
  - `getPresetFields(vendor: TrackingVendor): PresetField[]`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, expect, it } from 'vitest';
import { buildScript } from '@/lib/tracking/presets';

const base = {
  id: 's', name: 'S', enabled: true, placement: 'head' as const,
  consent_category: 'statistics' as const, pages: { mode: 'all' as const, patterns: [] },
  devices: 'all' as const, order: 0, created_at: '', updated_at: '',
};

describe('buildScript', () => {
  it('builds a GA4 tag', () => {
    const out = buildScript({ ...base, vendor: 'ga4', settings: { measurement_id: 'G-ABC123' } });
    expect(out.src).toContain('googletagmanager.com/gtag/js');
    expect(out.src).toContain('G-ABC123');
    expect(out.code).toContain("gtag('config', \"G-ABC123\")");
  });

  it('builds a GTM tag', () => {
    const out = buildScript({ ...base, vendor: 'gtm', settings: { container_id: 'GTM-XYZ' } });
    expect(out.src).toContain('gtm.js?id=GTM-XYZ');
    expect(out.code).toContain("'gtm.start'");
  });

  it('keeps custom html verbatim', () => {
    const out = buildScript({ ...base, vendor: 'custom_html', settings: {}, custom: { code: 'console.log(1)' } });
    expect(out.code).toBe('console.log(1)');
  });

  it('returns custom external attributes', () => {
    const out = buildScript({ ...base, vendor: 'custom_external', settings: {}, custom: { src: 'https://example.com/a.js', async: true } });
    expect(out.src).toBe('https://example.com/a.js');
    expect(out.async).toBe(true);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/lib/tracking/__tests__/presets.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement**

Create `src/lib/tracking/presets.ts`. At minimum:

```ts
export function buildScript(script: TrackingScript): InjectedScript {
  const s = script.settings;
  const id = (key: string) => String(s[key] ?? '').trim();

  switch (script.vendor) {
    case 'ga4':
    case 'google_ads': {
      const measurement = id(script.vendor === 'ga4' ? 'measurement_id' : 'conversion_id');
      return {
        src: `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurement)}`,
        code: [
          'window.dataLayer = window.dataLayer || [];',
          'function gtag(){window.dataLayer.push(arguments);}',
          "gtag('js', new Date());",
          `gtag('config', ${JSON.stringify(measurement)});`,
        ].join('\n'),
      };
    }
    case 'gtm':
      return {
        src: `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id('container_id'))}`,
        code: [
          'window.dataLayer = window.dataLayer || [];',
          "window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});",
        ].join('\n'),
      };
    case 'meta_pixel':
      return {
        code: [
          "!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');",
          `fbq('init', ${JSON.stringify(id('pixel_id'))});`,
          "fbq('track', 'PageView');",
        ].join('\n'),
      };
    case 'custom_html':
      return { code: script.custom?.code ?? '' };
    case 'custom_external':
      return {
        src: script.custom?.src,
        async: script.custom?.async ?? true,
        defer: script.custom?.defer ?? false,
        attributes: script.custom?.attributes,
      };
    // tiktok_pixel, linkedin_insight, microsoft_clarity, hotjar,
    // pinterest_tag, snapchat_pixel : snippets standards, même structure.
    default:
      return { code: '' };
  }
}
```

Add `PRESETS` metadata for the admin UI: label, description, fields (`name`, `label`, `placeholder`, `required`, `pattern`).

- [ ] **Step 4: Run tests**

Run: `npx vitest run src/lib/tracking/__tests__/presets.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/tracking/presets.ts src/lib/tracking/__tests__/presets.test.ts
git commit -m "feat(tracking): add vendor presets and snippet builders"
```

---

### Task 5: Runtime d'injection et Consent Mode v2

**Files:**
- Create: `src/components/tracking/TrackingRuntime.tsx`
- Modify: `src/lib/privacy/consent-store.ts` (dispatch event)
- Test: `src/lib/tracking/__tests__/runtime.test.ts` (jsdom)

**Interfaces:**
- Consumes: `getInactiveReason`, `buildScript`, `getStoredConsent`, `installVendorStubs`, `applyConsentMode`.
- Produces: `<TrackingRuntime config={TrackingConfig} />`.

- [ ] **Step 1: Write the failing test**

```ts
// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { TrackingRuntime } from '@/components/tracking/TrackingRuntime';

vi.mock('next/navigation', () => ({ usePathname: () => '/' }));
vi.mock('@/lib/privacy/consent-store', () => ({
  getStoredConsent: () => ({ necessary: true, statistics: false, marketing: false, preferences: false, personalization_ai: false, updated_at: '', consent_version: '', policy_version: '', profiling_enabled: false }),
}));

describe('TrackingRuntime', () => {
  it('does not load a marketing script without consent', () => {
    render(<TrackingRuntime config={{ version: 1, updated_at: '', events: [], audit: [], scripts: [{
      id: 's1', name: 'Ads', enabled: true, vendor: 'google_ads', placement: 'head',
      consent_category: 'marketing', pages: { mode: 'all', patterns: [] }, devices: 'all',
      order: 0, settings: { conversion_id: 'AW-1' }, created_at: '', updated_at: '',
    }] }} />);
    expect(document.querySelector('script[src*="googletagmanager"]')).toBeNull();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/lib/tracking/__tests__/runtime.test.ts`
Expected: FAIL (component missing). If `@testing-library/react` is not installed, use `react-dom/client` with `act` instead, or skip the render and test a exported `syncScripts` helper. Prefer the helper to avoid adding a dependency.

- [ ] **Step 3: Implement consent event**

In `src/lib/privacy/consent-store.ts`, at the end of `saveConsent`, before `return updated`:

```ts
if (typeof window !== 'undefined') {
  window.dispatchEvent(new CustomEvent('gudpreiss:consent-changed', { detail: updated }));
}
```

- [ ] **Step 4: Implement runtime**

Create `src/components/tracking/TrackingRuntime.tsx`:

```tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import type { ConsentState } from '@/types/privacy';
import type { TrackingConfig, TrackingScript } from '@/types/tracking';
import { getStoredConsent } from '@/lib/privacy/consent-store';
import { getInactiveReason } from '@/lib/tracking/targeting';
import { buildScript } from '@/lib/tracking/presets';
import { installVendorStubs, applyConsentMode } from '@/lib/tracking/events';
import { TrackingDebugPanel } from './TrackingDebugPanel';

const injected = new Map<string, HTMLScriptElement>();
const loadedCategories = new Set<string>();

function inject(script: TrackingScript) {
  if (injected.has(script.id)) return;
  const built = buildScript(script);
  if (!built.src && !built.code) return;
  const el = document.createElement('script');
  if (built.src) el.src = built.src;
  if (built.async) el.async = true;
  if (built.defer) el.defer = true;
  if (built.code) el.textContent = built.code;
  Object.entries(built.attributes ?? {}).forEach(([k, v]) => el.setAttribute(k, v));
  if (script.placement === 'head') document.head.appendChild(el);
  else if (script.placement === 'body_start') document.body.insertBefore(el, document.body.firstChild);
  else document.body.appendChild(el);
  injected.set(script.id, el);
  loadedCategories.add(script.consent_category);
}

function remove(id: string) {
  injected.get(id)?.remove();
  injected.delete(id);
}

export function TrackingRuntime({ config }: { config: TrackingConfig }) {
  const pathname = usePathname();
  const [consent, setConsent] = useState<ConsentState>(() => getStoredConsent());
  const [debug, setDebug] = useState(false);

  useEffect(() => {
    installVendorStubs(config);
    applyConsentMode(consent);
    setDebug(new URLSearchParams(window.location.search).has('tracking_debug'));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onChange = (e: Event) => {
      const next = (e as CustomEvent<ConsentState>).detail ?? getStoredConsent();
      setConsent(next);
    };
    window.addEventListener('gudpreiss:consent-changed', onChange);
    window.addEventListener('storage', onChange);
    return () => {
      window.removeEventListener('gudpreiss:consent-changed', onChange);
      window.removeEventListener('storage', onChange);
    };
  }, []);

  useEffect(() => {
    if (pathname.startsWith('/admin')) return;
    const now = new Date();
    const active = config.scripts.filter((s) => !getInactiveReason(s, { pathname, consent, now }));
    const activeIds = new Set(active.map((s) => s.id));
    for (const id of Array.from(injected.keys())) {
      if (!activeIds.has(id)) remove(id);
    }
    active.sort((a, b) => a.order - b.order || a.name.localeCompare(b.name)).forEach(inject);
    applyConsentMode(consent);

    const revoked = Array.from(loadedCategories).some((c) => !consent[c as keyof ConsentState]);
    if (revoked && !sessionStorage.getItem('tracking:reload-guard')) {
      sessionStorage.setItem('tracking:reload-guard', '1');
      window.location.reload();
    }
  }, [pathname, consent, config]);

  if (pathname.startsWith('/admin')) return null;
  return debug ? <TrackingDebugPanel config={config} consent={consent} injectedIds={Array.from(injected.keys())} pathname={pathname} /> : null;
}
```

- [ ] **Step 5: Run tests**

Run: `npx vitest run src/lib/tracking/__tests__/runtime.test.ts`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components/tracking/TrackingRuntime.tsx src/lib/privacy/consent-store.ts src/lib/tracking/__tests__/runtime.test.ts
git commit -m "feat(tracking): inject scripts client-side with consent gating"
```

---

### Task 6: Moteur d'événements e-commerce

**Files:**
- Create: `src/lib/tracking/events.ts`
- Test: `src/lib/tracking/__tests__/events.test.ts`

**Interfaces:**
- Produces: `installVendorStubs(config)`, `applyConsentMode(consent)`, `trackEcommerceEvent(event, payload)`, `getEcommercePayloadForOrder(order)`, `getEcommercePayloadForProduct(product)`.

- [ ] **Step 1: Write the failing test**

```ts
// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { applyConsentMode, installVendorStubs, trackEcommerceEvent } from '@/lib/tracking/events';
import type { TrackingConfig } from '@/types/tracking';

const config: TrackingConfig = { version: 1, updated_at: '', audit: [], scripts: [], events: [
  { id: 'e1', event: 'purchase', enabled: true, destinations: [{ id: 'd1', vendor: 'ga4', enabled: true }], updated_at: '' },
]};

describe('events', () => {
  beforeEach(() => {
    (window as any).dataLayer = [];
    delete (window as any).gtag;
  });

  it('pushes events to dataLayer', () => {
    installVendorStubs(config);
    trackEcommerceEvent('purchase', { transaction_id: 'GP-1', value: 10, currency: 'EUR' });
    expect((window as any).dataLayer).toContainEqual(expect.objectContaining({ event: 'purchase', transaction_id: 'GP-1' }));
  });

  it('maps consent mode', () => {
    installVendorStubs(config);
    applyConsentMode({ necessary: true, preferences: true, statistics: true, marketing: false, personalization_ai: false, updated_at: '', consent_version: '', policy_version: '', profiling_enabled: false });
    expect((window as any).dataLayer).toContainEqual(expect.objectContaining({ event: 'consent', analytics_storage: 'granted', ad_storage: 'denied' }));
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/lib/tracking/__tests__/events.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement**

Create `src/lib/tracking/events.ts` with:
- `installVendorStubs(config)`: initialize `dataLayer`, `gtag`, `fbq`, `ttq`, `pintrk`, `snaptr`, `lintrk` queue stubs only if a matching vendor exists.
- `applyConsentMode(state)`: call `gtag('consent', 'update', {...})` and push a `consent` event to dataLayer.
- `trackEcommerceEvent(event, payload)`: push to dataLayer, dispatch `gudpreiss:tracking`, iterate matching enabled `ConversionEvent`s, check destination consent by linked script, call vendor API, merge `custom_params`, dedupe purchase.
- `DEFAULT_EVENT_NAMES` mapping from spec §10.
- `getEcommercePayloadForOrder(order)`: map `Order.items` to `EcommerceItem[]`, sum values, include `transaction_id`, `value`, `currency: 'EUR'`, `tax`, `shipping`, `coupon`.
- `getEcommercePayloadForProduct(product)`: map to a single item.

- [ ] **Step 4: Run tests**

Run: `npx vitest run src/lib/tracking/__tests__/events.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/tracking/events.ts src/lib/tracking/__tests__/events.test.ts
git commit -m "feat(tracking): add ecommerce event engine and consent mode"
```

---

### Task 7: API admin

**Files:**
- Create: `src/app/api/admin/tracking/route.ts`
- Create: `src/lib/tracking/save.ts` (pure save/audit logic)
- Test: `src/lib/tracking/__tests__/save.test.ts`

**Interfaces:**
- Consumes: `trackingConfigSchema`, `getTrackingConfig`, `saveTrackingConfig`.
- Produces: `GET`/`PUT` handlers; `buildAuditEntry(config, operation, actor)`.

- [ ] **Step 1: Write the failing test**

```ts
import { describe, expect, it } from 'vitest';
import { buildAuditEntry, applySave } from '@/lib/tracking/save';
import { EMPTY_TRACKING_CONFIG } from '@/types/tracking';

describe('applySave', () => {
  it('rejects a stale version', () => {
    expect(() => applySave({ ...EMPTY_TRACKING_CONFIG, version: 2 }, 1, { action: 'update', target: 'x' }, 'a@b.c'))
      .toThrow('VERSION_CONFLICT');
  });

  it('increments the version and appends an audit entry', () => {
    const next = applySave(EMPTY_TRACKING_CONFIG, 0, { action: 'create', target: 'GA4' }, 'a@b.c');
    expect(next.version).toBe(1);
    expect(next.audit[0]).toMatchObject({ actor: 'a@b.c', action: 'create', target: 'GA4' });
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/lib/tracking/__tests__/save.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement pure save logic**

Create `src/lib/tracking/save.ts`:

```ts
import type { AuditEntry, TrackingConfig } from '@/types/tracking';

export type AuditOperation = Pick<AuditEntry, 'action' | 'target' | 'summary'>;

export function buildAuditEntry(operation: AuditOperation, actor: string): AuditEntry {
  return {
    id: `aud_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    actor,
    action: operation.action,
    target: operation.target,
    summary: operation.summary,
  };
}

export function applySave(
  config: TrackingConfig,
  expectedVersion: number,
  operation: AuditOperation,
  actor: string
): TrackingConfig {
  if (config.version !== expectedVersion) throw new Error('VERSION_CONFLICT');
  return {
    ...config,
    version: expectedVersion + 1,
    updated_at: new Date().toISOString(),
    audit: [buildAuditEntry(operation, actor), ...config.audit].slice(0, 200),
  };
}
```

- [ ] **Step 4: Implement route**

Create `src/app/api/admin/tracking/route.ts`:

```ts
import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { getServerSession } from '@/lib/supabase/server';
import { getTrackingConfig } from '@/lib/tracking/store';
import { saveTrackingConfig } from '@/lib/tracking/store';
import { trackingConfigSchema } from '@/lib/tracking/schema';
import { applySave, type AuditOperation } from '@/lib/tracking/save';

export const dynamic = 'force-dynamic';

async function requireManager() {
  const session = await getServerSession();
  return session.isAdmin ? session : null;
}

export async function GET() {
  const session = await requireManager();
  if (!session) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  const config = await getTrackingConfig();
  return NextResponse.json({ success: true, config }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function PUT(request: NextRequest) {
  const session = await requireManager();
  if (!session) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  try {
    const body = await request.json();
    const config = trackingConfigSchema.parse(body.config);
    const operation: AuditOperation = body.operation ?? { action: 'update', target: 'tracking' };
    const next = applySave(config as never, Number(body.expectedVersion), operation, session.email ?? 'unknown');
    await saveTrackingConfig(next);
    revalidateTag('tracking-config');
    return NextResponse.json({ success: true, config: next });
  } catch (error: any) {
    if (error?.message === 'VERSION_CONFLICT') {
      return NextResponse.json({ success: false, error: 'VERSION_CONFLICT', config: await getTrackingConfig() }, { status: 409 });
    }
    if (error?.issues) {
      return NextResponse.json({ success: false, error: 'VALIDATION_ERROR', issues: error.issues }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error?.message || 'Server error' }, { status: 500 });
  }
}
```

- [ ] **Step 5: Run tests**

Run: `npx vitest run src/lib/tracking/__tests__/save.test.ts`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/lib/tracking/save.ts src/app/api/admin/tracking/route.ts src/lib/tracking/__tests__/save.test.ts
git commit -m "feat(tracking): add admin tracking API with versioning and audit"
```

---

### Task 8: Page admin — onglet Scripts

**Files:**
- Create: `src/app/admin/scripts/page.tsx`
- Create: `src/app/admin/scripts/_components/ScriptTable.tsx`
- Create: `src/app/admin/scripts/_components/ScriptForm.tsx`
- Modify: `src/app/admin/layout.tsx` (nav item)

**Interfaces:**
- Consumes: `TrackingConfig`, `TrackingScript`, `PRESETS`, `getPresetFields`, `/api/admin/tracking`.
- Produces: page with create/edit/delete/duplicate/reorder/toggle.

- [ ] **Step 1: Add nav item**

In `src/app/admin/layout.tsx`, import `Code2` from `lucide-react` and add after Marketing:

```ts
{ href: '/admin/scripts', labelKey: 'Scripts & Tracking', icon: Code2 },
```

- [ ] **Step 2: Build the page shell**

`src/app/admin/scripts/page.tsx` (client):
- `useState<TrackingConfig | null>(null)`, `loading`, `saving`, `activeTab`.
- `load()` fetch `/api/admin/tracking`.
- `save(operation, mutate)` sends `PUT` with `expectedVersion` and operation, handles 409 with a toast and reload.
- Header in German: « Scripts & Tracking », sous-titre.
- Tabs: `Scripts`, `Events`, `Import/Export`, `Journal`.
- Summary cards: active scripts, consent-blocked, last update.
- Render `<ScriptTable>` and `<ScriptForm>`.

- [ ] **Step 3: Build the table**

`ScriptTable` props:
```ts
type Props = {
  scripts: TrackingScript[];
  onChange: (scripts: TrackingScript[]) => void;
  onEdit: (script: TrackingScript) => void;
  onDelete: (id: string) => void;
  onDuplicate: (script: TrackingScript) => void;
};
```
Render a responsive table with: order up/down, name+vendor, placement, consent category, pages summary, enabled toggle, actions. Use lucide `ArrowUp`, `ArrowDown`, `Pencil`, `Copy`, `Trash2`.

- [ ] **Step 4: Build the form**

`ScriptForm` props:
```ts
type Props = {
  initial?: TrackingScript | null;
  onSave: (script: TrackingScript) => void;
  onCancel: () => void;
};
```
Sections: vendor grid, dynamic fields from `PRESETS`, placement, consent category, pages mode + patterns (textarea, one per line), devices, schedule, notes, generated snippet preview (`<pre>`), enabled toggle. Use `buildScript(script)` for the preview.

- [ ] **Step 5: Manual verification**

Run: `npm run dev`
Open `/admin/scripts` logged as admin. Create a GA4 script with a fake `G-TEST123`, save, reload the page, verify it persists. Then open `/` with `?tracking_debug=1` and verify the script is listed as blocked (`consent`).

- [ ] **Step 6: Commit**

```bash
git add src/app/admin/scripts src/app/admin/layout.tsx
git commit -m "feat(tracking): add admin scripts page and editor"
```

---

### Task 9: Onglets Événements, Import/Export, Journal et debug

**Files:**
- Create: `src/app/admin/scripts/_components/EventsPanel.tsx`
- Create: `src/app/admin/scripts/_components/ImportExportPanel.tsx`
- Create: `src/app/admin/scripts/_components/AuditPanel.tsx`
- Create: `src/components/tracking/TrackingDebugPanel.tsx`
- Modify: `src/app/admin/scripts/page.tsx`

**Interfaces:**
- Consumes: `ConversionEvent`, `EcommerceEventName`, `AuditEntry`.
- Produces: functional tabs.

- [ ] **Step 1: Events panel**

Render the 6 standard events. For each: enabled toggle, list of destinations (add/remove), destination vendor select, linked script select (filtered by vendor), Google Ads `send_to` input, optional event name, custom params JSON textarea. Show the normalized payload preview and a badge « verbunden » or « manuell ».

- [ ] **Step 2: Import/Export panel**

- Export: `Blob` + `URL.createObjectURL`, filename `tracking-config-YYYY-MM-DD.json`.
- Import: `<input type="file" accept="application/json">`, parse, `validateTrackingConfig`, show counts, confirm, call the same `save` with `action: 'import'`.
- Never apply an invalid file.

- [ ] **Step 3: Audit panel**

Table of `config.audit` with date, actor, action, target, summary. Filter by action.

- [ ] **Step 4: Debug panel**

`TrackingDebugPanel` props:
```ts
type Props = {
  config: TrackingConfig;
  consent: ConsentState;
  injectedIds: string[];
  pathname: string;
};
```
Floating panel bottom-right, dark background, sections: Consent, Scripts (configured/injected/blocked with `getInactiveReason`), Events (listen to `gudpreiss:tracking`), DataLayer button. Close button. Never render on `/admin` (parent handles).

- [ ] **Step 5: Manual verification**

- Create a Meta Pixel script with category `marketing`, enable it.
- Visit `/` without consent: debug panel shows `consent` as the reason.
- Accept all cookies: the script appears as injected.
- Trigger a purchase on `/checkout/success?order_number=...` with a real order: debug panel shows one `purchase` event.

- [ ] **Step 6: Commit**

```bash
git add src/app/admin/scripts src/components/tracking/TrackingDebugPanel.tsx
git commit -m "feat(tracking): add events, import/export, audit and debug UI"
```

---

### Task 10: Branchement des événements e-commerce

**Files:**
- Modify: `src/context/cart-context.tsx`
- Modify: `src/app/(store)/checkout/page.tsx`
- Modify: `src/app/(store)/shop/[slug]/page.tsx`
- Modify: `src/app/(store)/checkout/success/page.tsx`

**Interfaces:**
- Consumes: `trackEcommerceEvent`, `getEcommercePayloadForOrder`, `getEcommercePayloadForProduct`.

- [ ] **Step 1: add_to_cart**

In `cart-context.tsx`, import `trackEcommerceEvent`. After `toast.success(...)` in `addItem`:

```ts
trackEcommerceEvent('add_to_cart', {
  currency: 'EUR',
  value: (variant?.price ?? product.price) * quantity,
  items: [{
    item_id: product.id,
    item_name: product.name,
    price: variant?.price ?? product.price,
    quantity,
    item_brand: product.brand_name,
    item_category: product.category_name,
    item_variant: variant?.name,
    sku: product.sku,
  }],
});
```

- [ ] **Step 2: begin_checkout**

In `checkout/page.tsx`, import `useRef`, `trackEcommerceEvent`. Add:

```ts
const checkoutTracked = useRef(false);
useEffect(() => {
  if (checkoutTracked.current || items.length === 0) return;
  checkoutTracked.current = true;
  trackEcommerceEvent('begin_checkout', {
    currency: 'EUR',
    value: total,
    coupon: appliedCoupon?.code,
    items: items.map((item) => ({
      item_id: item.product_id,
      item_name: item.product.name,
      price: item.variant?.price ?? item.product.price,
      quantity: item.quantity,
      item_brand: item.product.brand_name,
      item_category: item.product.category_name,
      item_variant: item.variant?.name,
      sku: item.product.sku,
    })),
  });
}, [items, total, appliedCoupon]);
```

- [ ] **Step 3: view_item**

In `shop/[slug]/page.tsx`, after `setProduct(prod)` and images, add:

```ts
trackEcommerceEvent('view_item', {
  currency: 'EUR',
  value: prod.price,
  items: [{
    item_id: prod.id,
    item_name: prod.name,
    price: prod.price,
    quantity: 1,
    item_brand: prod.brand_name,
    item_category: prod.category_name,
    sku: prod.sku,
  }],
});
```

Guard against duplicate fires by keying a `useRef` on slug.

- [ ] **Step 4: purchase**

In `checkout/success/page.tsx`, in `loadOrder`, after a real order is set and before `setLoading(false)`:

```ts
if (order && order.items.length > 0 && order.total_amount > 0) {
  trackEcommerceEvent('purchase', getEcommercePayloadForOrder(order));
}
```

Use `order_number` as `transaction_id`; the engine deduplicates.

- [ ] **Step 5: Manual verification**

- Add a product to cart: debug panel shows `add_to_cart`.
- Open checkout: `begin_checkout`.
- Open a product page: `view_item`.
- Complete a real test order: `purchase` once, with correct value and items.
- Reload the success page: no duplicate `purchase`.

- [ ] **Step 6: Commit**

```bash
git add src/context/cart-context.tsx "src/app/(store)/checkout/page.tsx" "src/app/(store)/shop/[slug]/page.tsx" "src/app/(store)/checkout/success/page.tsx"
git commit -m "feat(tracking): emit ecommerce events from cart, checkout and product pages"
```

---

### Task 11: Vérifications finales et documentation

**Files:**
- Create: `docs/tracking-scripts.md`
- Optionally modify: `README.md` (link to the doc)

- [ ] **Step 1: Write the user documentation**

Explain in French/German:
- where to manage scripts (`/admin/scripts`);
- consent categories and what each gates;
- placements and targeting syntax (`*`, `**`);
- how to read the debug panel;
- how to add a custom conversion event via `window.gudpreissTracking.track`;
- warning: never put secrets in a script.

- [ ] **Step 2: Run the full verification**

```bash
npm run typecheck
npm run test:unit
npm run build
```

Expected: all pass. If `npm run build` fails because of missing env vars, document the exact error and verify with `npm run dev` instead; do not mark the task done until the build passes or the failure is clearly environmental.

- [ ] **Step 3: Final commit**

```bash
git add docs/tracking-scripts.md README.md
git commit -m "docs(tracking): document script manager usage"
```

---

## Self-review notes

- Spec §5 → Task 1.
- Spec §6 → Task 2.
- Spec §7 → Task 4.
- Spec §8 → Task 5.
- Spec §9 → Tasks 5 and 6.
- Spec §10 → Tasks 6 and 10.
- Spec §11 → Task 7.
- Spec §12 → Tasks 8 and 9.
- Spec §13/14/15 → Tasks 1–11.
- No placeholder steps remain; UI tasks list exact props and manual acceptance checks.
