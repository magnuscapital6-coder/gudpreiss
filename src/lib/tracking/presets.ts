import type {
  InjectedScript,
  TrackingCategory,
  TrackingPlacement,
  TrackingScript,
  TrackingVendor,
} from '@/types/tracking';

export type PresetFieldType = 'text' | 'textarea' | 'number' | 'boolean';

export type PresetField = {
  name: string;
  label: string;
  placeholder?: string;
  help?: string;
  required?: boolean;
  pattern?: string;
  type?: PresetFieldType;
};

export type PresetDefinition = {
  label: string;
  description: string;
  defaultCategory: TrackingCategory;
  defaultPlacement: TrackingPlacement;
  fields: PresetField[];
};

const text = (name: string, label: string, placeholder: string, pattern?: string, help?: string): PresetField => ({
  name,
  label,
  placeholder,
  required: true,
  pattern,
  help,
});

export const PRESETS: Record<TrackingVendor, PresetDefinition> = {
  ga4: {
    label: 'Google Analytics 4',
    description: 'GA4-Messung inklusive gtag.js und Seitenaufruf.',
    defaultCategory: 'statistics',
    defaultPlacement: 'head',
    fields: [text('measurement_id', 'Mess-ID', 'G-XXXXXXXXXX', '^G-[A-Z0-9]+$', 'Beginnt mit G-.')],
  },
  google_ads: {
    label: 'Google Ads',
    description: 'Google-Ads-Conversion-Tag. Conversion-Labels werden pro Ereignis gesetzt.',
    defaultCategory: 'marketing',
    defaultPlacement: 'head',
    fields: [text('conversion_id', 'Conversion-ID', 'AW-XXXXXXXXX', '^AW-[0-9]+$', 'Beginnt mit AW-.')],
  },
  gtm: {
    label: 'Google Tag Manager',
    description: 'Container laden; Tags werden im GTM verwaltet.',
    defaultCategory: 'marketing',
    defaultPlacement: 'head',
    fields: [text('container_id', 'Container-ID', 'GTM-XXXXXXX', '^GTM-[A-Z0-9]+$', 'Beginnt mit GTM-.')],
  },
  meta_pixel: {
    label: 'Meta Pixel',
    description: 'Facebook/Instagram Pixel inklusive PageView.',
    defaultCategory: 'marketing',
    defaultPlacement: 'head',
    fields: [text('pixel_id', 'Pixel-ID', '123456789012345', '^[0-9]+$', 'Nur Ziffern.')],
  },
  tiktok_pixel: {
    label: 'TikTok Pixel',
    description: 'TikTok Pixel inklusive page().',
    defaultCategory: 'marketing',
    defaultPlacement: 'head',
    fields: [text('pixel_id', 'Pixel-ID', 'CXXXXXXXXXXXXXXX', '^[A-Z0-9]+$', 'Aus dem TikTok Events Manager.')],
  },
  linkedin_insight: {
    label: 'LinkedIn Insight Tag',
    description: 'LinkedIn Conversion Tracking.',
    defaultCategory: 'marketing',
    defaultPlacement: 'head',
    fields: [text('partner_id', 'Partner-ID', '1234567', '^[0-9]+$', 'Nur Ziffern.')],
  },
  microsoft_clarity: {
    label: 'Microsoft Clarity',
    description: 'Session-Aufzeichnung und Heatmaps.',
    defaultCategory: 'statistics',
    defaultPlacement: 'head',
    fields: [text('project_id', 'Projekt-ID', 'abcdefghij', '^[a-z0-9]+$', 'Kleinbuchstaben und Ziffern.')],
  },
  hotjar: {
    label: 'Hotjar',
    description: 'Hotjar Tracking-Code (Version 6).',
    defaultCategory: 'statistics',
    defaultPlacement: 'head',
    fields: [text('site_id', 'Site-ID', '1234567', '^[0-9]+$', 'Nur Ziffern.')],
  },
  pinterest_tag: {
    label: 'Pinterest Tag',
    description: 'Pinterest Conversion Tag inklusive PageView.',
    defaultCategory: 'marketing',
    defaultPlacement: 'head',
    fields: [text('tag_id', 'Tag-ID', '2612345678901', '^[0-9]+$', 'Nur Ziffern.')],
  },
  snapchat_pixel: {
    label: 'Snapchat Pixel',
    description: 'Snap Pixel inklusive PAGE_VIEW.',
    defaultCategory: 'marketing',
    defaultPlacement: 'head',
    fields: [text('pixel_id', 'Pixel-ID', 'xxxxxxxx-xxxx-xxxx', '^[0-9a-fA-F-]+$', 'Mit oder ohne Bindestriche.')],
  },
  custom_html: {
    label: 'Eigenes HTML/JavaScript',
    description: 'Freier Code. Wird unverändert in die Seite eingefügt.',
    defaultCategory: 'marketing',
    defaultPlacement: 'head',
    fields: [
      {
        name: 'code',
        label: 'Code',
        type: 'textarea',
        required: true,
        placeholder: 'console.log("Hallo")',
        help: 'Wird als <script>-Inhalt injiziert. Keine Secrets hinterlegen.',
      },
    ],
  },
  custom_external: {
    label: 'Externes Script',
    description: 'Script von einer HTTPS-URL laden.',
    defaultCategory: 'marketing',
    defaultPlacement: 'head',
    fields: [
      text('src', 'URL', 'https://example.com/tag.js', '^https://', 'Nur HTTPS oder ein relativer Pfad.'),
      { name: 'async', label: 'Async', type: 'boolean' },
      { name: 'defer', label: 'Defer', type: 'boolean' },
    ],
  },
};

export function getPresetFields(vendor: TrackingVendor): PresetField[] {
  return PRESETS[vendor].fields;
}

function quoted(value: unknown): string {
  return JSON.stringify(String(value ?? ''));
}

function setting(script: TrackingScript, key: string): string {
  return String(script.settings[key] ?? '').trim();
}

export function buildScript(script: TrackingScript): InjectedScript {
  switch (script.vendor) {
    case 'ga4':
    case 'google_ads': {
      const idField = script.vendor === 'ga4' ? 'measurement_id' : 'conversion_id';
      const measurementId = setting(script, idField);
      return {
        src: `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`,
        async: true,
        code: [
          'window.dataLayer = window.dataLayer || [];',
          'function gtag(){window.dataLayer.push(arguments);}',
          "gtag('js', new Date());",
          `gtag('config', ${quoted(measurementId)});`,
        ].join('\n'),
      };
    }
    case 'gtm':
      return {
        src: `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(setting(script, 'container_id'))}`,
        async: true,
        code: [
          'window.dataLayer = window.dataLayer || [];',
          "window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});",
        ].join('\n'),
      };
    case 'meta_pixel':
      return {
        code: [
          "!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');",
          `fbq('init', ${quoted(setting(script, 'pixel_id'))});`,
          "fbq('track', 'PageView');",
        ].join('\n'),
      };
    case 'tiktok_pixel':
      return {
        code: [
          '!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e};ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=r;ttq._t=ttq._t||{};ttq._t[e]=+new Date;ttq._o=ttq._o||{};ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript";o.async=!0;o.src=r+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};}(window,document,"ttq");',
          `ttq.load(${quoted(setting(script, 'pixel_id'))});`,
          'ttq.page();',
        ].join('\n'),
      };
    case 'linkedin_insight':
      return {
        code: [
          `window._linkedin_partner_id = ${quoted(setting(script, 'partner_id'))};`,
          'window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];',
          'window._linkedin_data_partner_ids.push(window._linkedin_partner_id);',
          '(function(l){if(!l){window.lintrk=function(a,b){window.lintrk.q.push([a,b])};window.lintrk.q=[]}var s=document.getElementsByTagName("script")[0];var b=document.createElement("script");b.type="text/javascript";b.async=true;b.src="https://snap.licdn.com/li.lms-analytics/insight.min.js";s.parentNode.insertBefore(b,s);})(window.lintrk);',
        ].join('\n'),
      };
    case 'microsoft_clarity':
      return {
        code: [
          '(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",' +
            `${quoted(setting(script, 'project_id'))});`,
        ].join('\n'),
      };
    case 'hotjar':
      return {
        code: [
          `window._hjSettings={hjid:${Number(setting(script, 'site_id')) || 0},hjsv:6};`,
          '(function(h,o,t,j,a,r){h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};h._hjSettings={hjid:window._hjSettings.hjid,hjsv:window._hjSettings.hjsv};a=o.getElementsByTagName("head")[0];r=o.createElement("script");r.async=1;r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;a.appendChild(r);})(window,document,"https://static.hotjar.com/c/hotjar-",".js?sv=");',
        ].join('\n'),
      };
    case 'pinterest_tag':
      return {
        code: [
          '!function(e){if(!window.pintrk){window.pintrk=function(){window.pintrk.queue.push(Array.prototype.slice.call(arguments))};var n=window.pintrk;n.queue=[];n.version="3.0";var t=document.createElement("script");t.async=!0;t.src=e;var r=document.getElementsByTagName("script")[0];r.parentNode.insertBefore(t,r)}}("https://s.pinimg.com/ct/core.js");',
          `pintrk('load', ${quoted(setting(script, 'tag_id'))});`,
          "pintrk('page');",
        ].join('\n'),
      };
    case 'snapchat_pixel':
      return {
        code: [
          '(function(e,t,n){if(e.snaptr)return;var a=e.snaptr=function(){a.handleRequest?a.handleRequest.apply(a,arguments):a.queue.push(arguments)};a.queue=[];var s="script";var r=t.createElement(s);r.async=!0;r.src=n;var u=t.getElementsByTagName(s)[0];u.parentNode.insertBefore(r,u)})(window,document,"https://sc-static.net/scevent.min.js");',
          `snaptr('init', ${quoted(setting(script, 'pixel_id'))});`,
          "snaptr('track', 'PAGE_VIEW');",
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
    default:
      return { code: '' };
  }
}

export function createScriptDraft(vendor: TrackingVendor, id: string): TrackingScript {
  const preset = PRESETS[vendor];
  const now = new Date().toISOString();
  return {
    id,
    name: preset.label,
    enabled: false,
    vendor,
    placement: preset.defaultPlacement,
    consent_category: preset.defaultCategory,
    pages: { mode: 'all', patterns: [] },
    devices: 'all',
    order: 0,
    settings: {},
    custom: vendor === 'custom_html' || vendor === 'custom_external' ? {} : undefined,
    created_at: now,
    updated_at: now,
  };
}
