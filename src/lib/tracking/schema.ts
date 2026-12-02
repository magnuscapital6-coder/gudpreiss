import { z } from 'zod';
import type { TrackingConfig, TrackingVendor } from '@/types/tracking';

const scalarValueSchema = z.union([z.string(), z.number(), z.boolean()]);

const vendorSchema = z.enum([
  'ga4',
  'google_ads',
  'gtm',
  'meta_pixel',
  'tiktok_pixel',
  'linkedin_insight',
  'microsoft_clarity',
  'hotjar',
  'pinterest_tag',
  'snapchat_pixel',
  'custom_html',
  'custom_external',
]);

const placementSchema = z.enum(['head', 'body_start', 'body_end']);
const deviceSchema = z.enum(['all', 'desktop', 'tablet', 'mobile']);
const pageModeSchema = z.enum(['all', 'include', 'exclude']);
const categorySchema = z.enum([
  'necessary',
  'preferences',
  'statistics',
  'marketing',
  'personalization_ai',
]);
const eventNameSchema = z.enum([
  'purchase',
  'add_to_cart',
  'begin_checkout',
  'view_item',
  'sign_up',
  'generate_lead',
]);
const destinationVendorSchema = z.enum([
  'ga4',
  'google_ads',
  'meta_pixel',
  'tiktok_pixel',
  'linkedin_insight',
  'custom',
]);
const auditActionSchema = z.enum([
  'create',
  'update',
  'delete',
  'duplicate',
  'import',
  'reorder',
  'toggle',
]);

const scheduleSchema = z
  .object({
    from: z.string().datetime().optional(),
    until: z.string().datetime().optional(),
  })
  .superRefine((value, ctx) => {
    if (value.from && value.until && new Date(value.from) > new Date(value.until)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['until'],
        message: 'Das Enddatum muss nach dem Startdatum liegen.',
      });
    }
  });

const pageRuleSchema = z
  .object({
    mode: pageModeSchema,
    patterns: z.array(z.string().min(1).max(200)).max(50),
  })
  .superRefine((value, ctx) => {
    if (value.mode !== 'all' && value.patterns.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['patterns'],
        message: 'Mindestens ein Seitenmuster ist erforderlich.',
      });
    }
    value.patterns.forEach((pattern, index) => {
      if (!pattern.startsWith('/')) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['patterns', index],
          message: 'Seitenmuster müssen mit "/" beginnen.',
        });
      }
    });
  });

const customScriptSchema = z.object({
  code: z.string().max(100_000).optional(),
  src: z.string().max(2_000).optional(),
  async: z.boolean().optional(),
  defer: z.boolean().optional(),
  attributes: z.record(z.string().max(100), z.string().max(1_000)).optional(),
});

const VENDOR_ID_FIELD: Partial<Record<TrackingVendor, string>> = {
  ga4: 'measurement_id',
  google_ads: 'conversion_id',
  gtm: 'container_id',
  meta_pixel: 'pixel_id',
  tiktok_pixel: 'pixel_id',
  linkedin_insight: 'partner_id',
  microsoft_clarity: 'project_id',
  hotjar: 'site_id',
  pinterest_tag: 'tag_id',
  snapchat_pixel: 'pixel_id',
};

const VENDOR_ID_PATTERN: Partial<Record<TrackingVendor, RegExp>> = {
  ga4: /^G-[A-Z0-9]+$/,
  google_ads: /^AW-[0-9]+$/,
  gtm: /^GTM-[A-Z0-9]+$/,
  meta_pixel: /^[0-9]+$/,
  tiktok_pixel: /^[A-Z0-9]+$/i,
  linkedin_insight: /^[0-9]+$/,
  microsoft_clarity: /^[a-z0-9]+$/i,
  hotjar: /^[0-9]+$/,
  pinterest_tag: /^[0-9]+$/,
  snapchat_pixel: /^[0-9a-fA-F-]+$/,
};

function isSafeExternalSrc(src: string): boolean {
  if (src.startsWith('/') && !src.startsWith('//')) return true;
  try {
    const url = new URL(src);
    return url.protocol === 'https:';
  } catch {
    return false;
  }
}

const trackingScriptSchema = z
  .object({
    id: z.string().min(1).max(80),
    name: z.string().min(1).max(120),
    enabled: z.boolean(),
    vendor: vendorSchema,
    placement: placementSchema,
    consent_category: categorySchema,
    pages: pageRuleSchema,
    devices: deviceSchema,
    schedule: scheduleSchema.optional(),
    order: z.number().int().min(0),
    settings: z.record(z.string().max(80), scalarValueSchema),
    custom: customScriptSchema.optional(),
    notes: z.string().max(2_000).optional(),
    created_at: z.string().datetime(),
    updated_at: z.string().datetime(),
    created_by: z.string().max(320).optional(),
  })
  .superRefine((script, ctx) => {
    if (!script.enabled) return;

    const requiredField = VENDOR_ID_FIELD[script.vendor];
    const pattern = VENDOR_ID_PATTERN[script.vendor];
    if (requiredField && pattern) {
      const raw = script.settings[requiredField];
      const value = typeof raw === 'string' ? raw.trim() : '';
      if (!value) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['settings', requiredField],
          message: 'Diese ID ist für ein aktives Script erforderlich.',
        });
      } else if (!pattern.test(value)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['settings', requiredField],
          message: 'Ungültiges ID-Format.',
        });
      }
    }

    if (script.vendor === 'custom_html') {
      const code = script.custom?.code?.trim();
      if (!code) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['custom', 'code'],
          message: 'Für ein aktives Custom-Script ist Code erforderlich.',
        });
      }
    }

    if (script.vendor === 'custom_external') {
      const src = script.custom?.src?.trim();
      if (!src) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['custom', 'src'],
          message: 'Für ein aktives externes Script ist eine URL erforderlich.',
        });
      } else if (!isSafeExternalSrc(src)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['custom', 'src'],
          message: 'Nur HTTPS- oder relative URLs sind erlaubt.',
        });
      }
    }
  });

const eventDestinationSchema = z
  .object({
    id: z.string().min(1).max(80),
    vendor: destinationVendorSchema,
    script_id: z.string().max(80).optional(),
    send_to: z.string().max(200).optional(),
    event_name: z.string().max(120).optional(),
    enabled: z.boolean(),
  })
  .superRefine((destination, ctx) => {
    if (destination.enabled && destination.vendor === 'google_ads' && !destination.send_to?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['send_to'],
        message: 'Google Ads benötigt ein Conversion-Ziel (AW-…).',
      });
    }
  });

const conversionEventSchema = z.object({
  id: z.string().min(1).max(80),
  event: eventNameSchema,
  enabled: z.boolean(),
  destinations: z.array(eventDestinationSchema).max(20),
  custom_params: z.record(z.string().max(80), scalarValueSchema).optional(),
  updated_at: z.string().datetime(),
});

const auditEntrySchema = z.object({
  id: z.string().min(1).max(80),
  timestamp: z.string().datetime(),
  actor: z.string().max(320),
  action: auditActionSchema,
  target: z.string().max(200),
  summary: z.string().max(1_000).optional(),
});

export const trackingConfigSchema = z
  .object({
    version: z.number().int().min(0),
    updated_at: z.string().datetime(),
    scripts: z.array(trackingScriptSchema).max(50),
    events: z.array(conversionEventSchema).max(30),
    audit: z.array(auditEntrySchema).max(200),
  })
  .superRefine((config, ctx) => {
    const ids = new Set<string>();
    config.scripts.forEach((script, index) => {
      if (ids.has(script.id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['scripts', index, 'id'],
          message: 'Script-IDs müssen eindeutig sein.',
        });
      }
      ids.add(script.id);
    });

    const totalCodeSize = config.scripts.reduce(
      (total, script) => total + (script.custom?.code?.length ?? 0) + (script.custom?.src?.length ?? 0),
      0
    );
    if (totalCodeSize > 500_000) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['scripts'],
        message: 'Der gesamte Script-Code darf 500 KB nicht überschreiten.',
      });
    }
  });

export function validateTrackingConfig(input: unknown): TrackingConfig {
  return trackingConfigSchema.parse(input) as TrackingConfig;
}
