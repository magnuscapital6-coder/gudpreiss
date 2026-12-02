import type { ConsentCategory } from '@/types/privacy';

export type TrackingVendor =
  | 'ga4'
  | 'google_ads'
  | 'gtm'
  | 'meta_pixel'
  | 'tiktok_pixel'
  | 'linkedin_insight'
  | 'microsoft_clarity'
  | 'hotjar'
  | 'pinterest_tag'
  | 'snapchat_pixel'
  | 'custom_html'
  | 'custom_external';

export type TrackingPlacement = 'head' | 'body_start' | 'body_end';
export type TrackingDevice = 'all' | 'desktop' | 'tablet' | 'mobile';
export type TrackingPageMode = 'all' | 'include' | 'exclude';
export type TrackingCategory = ConsentCategory;

export type TrackingPageRule = {
  mode: TrackingPageMode;
  /** Glob patterns: `*` matches one path segment, `**` matches everything. */
  patterns: string[];
};

export type TrackingSchedule = {
  /** ISO 8601 date-time. */
  from?: string;
  /** ISO 8601 date-time. */
  until?: string;
};

export type TrackingCustomScript = {
  code?: string;
  src?: string;
  async?: boolean;
  defer?: boolean;
  attributes?: Record<string, string>;
};

export type TrackingScript = {
  id: string;
  name: string;
  enabled: boolean;
  vendor: TrackingVendor;
  placement: TrackingPlacement;
  consent_category: TrackingCategory;
  pages: TrackingPageRule;
  devices: TrackingDevice;
  schedule?: TrackingSchedule;
  order: number;
  settings: Record<string, string | number | boolean>;
  custom?: TrackingCustomScript;
  notes?: string;
  created_at: string;
  updated_at: string;
  created_by?: string;
};

export type EventDestinationVendor =
  | 'ga4'
  | 'google_ads'
  | 'meta_pixel'
  | 'tiktok_pixel'
  | 'linkedin_insight'
  | 'custom';

export type EventDestination = {
  id: string;
  vendor: EventDestinationVendor;
  /** Linked tracking script, used for the vendor ID and consent category. */
  script_id?: string;
  /** Google Ads conversion target: `AW-XXXX/LABEL`. */
  send_to?: string;
  /** Optional vendor event name override. */
  event_name?: string;
  enabled: boolean;
};

export type EcommerceEventName =
  | 'purchase'
  | 'add_to_cart'
  | 'begin_checkout'
  | 'view_item'
  | 'sign_up'
  | 'generate_lead';

export type ConversionEvent = {
  id: string;
  event: EcommerceEventName;
  enabled: boolean;
  destinations: EventDestination[];
  custom_params?: Record<string, string | number | boolean>;
  updated_at: string;
};

export type AuditAction =
  | 'create'
  | 'update'
  | 'delete'
  | 'duplicate'
  | 'import'
  | 'reorder'
  | 'toggle';

export type AuditEntry = {
  id: string;
  timestamp: string;
  /** Email of the admin or manager who performed the action. */
  actor: string;
  action: AuditAction;
  target: string;
  summary?: string;
};

export type TrackingConfig = {
  version: number;
  updated_at: string;
  scripts: TrackingScript[];
  events: ConversionEvent[];
  audit: AuditEntry[];
};

export const EMPTY_TRACKING_CONFIG: TrackingConfig = {
  version: 0,
  updated_at: '1970-01-01T00:00:00.000Z',
  scripts: [],
  events: [],
  audit: [],
};

export type InjectedScript = {
  src?: string;
  code?: string;
  async?: boolean;
  defer?: boolean;
  attributes?: Record<string, string>;
};
