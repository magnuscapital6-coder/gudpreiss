'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link2, Plus, Save, Trash2, Unplug } from 'lucide-react';
import type {
  ConversionEvent,
  EcommerceEventName,
  EventDestination,
  EventDestinationVendor,
  TrackingConfig,
  TrackingScript,
  TrackingVendor,
} from '@/types/tracking';

const EVENT_ORDER: EcommerceEventName[] = [
  'purchase',
  'add_to_cart',
  'begin_checkout',
  'view_item',
  'sign_up',
  'generate_lead',
];

const EVENT_META: Record<EcommerceEventName, { label: string; description: string }> = {
  purchase: { label: 'Kauf', description: 'Wird auf der Bestellbestätigung ausgelöst.' },
  add_to_cart: { label: 'In den Warenkorb', description: 'Wird beim Hinzufügen eines Produkts ausgelöst.' },
  begin_checkout: { label: 'Checkout begonnen', description: 'Wird beim Öffnen des Checkouts ausgelöst.' },
  view_item: { label: 'Produktansicht', description: 'Wird auf einer Produktseite ausgelöst.' },
  sign_up: { label: 'Registrierung', description: 'Wird nach einer erfolgreichen Registrierung ausgelöst.' },
  generate_lead: { label: 'Lead', description: 'Für Formulare und Kontaktanfragen.' },
};

const DESTINATION_VENDORS: Array<{ value: EventDestinationVendor; label: string }> = [
  { value: 'ga4', label: 'Google Analytics 4' },
  { value: 'google_ads', label: 'Google Ads' },
  { value: 'meta_pixel', label: 'Meta Pixel' },
  { value: 'tiktok_pixel', label: 'TikTok Pixel' },
  { value: 'linkedin_insight', label: 'LinkedIn Insight' },
  { value: 'custom', label: 'Custom / DataLayer' },
];

const VENDOR_SCRIPT: Partial<Record<EventDestinationVendor, TrackingVendor>> = {
  ga4: 'ga4',
  google_ads: 'google_ads',
  meta_pixel: 'meta_pixel',
  tiktok_pixel: 'tiktok_pixel',
  linkedin_insight: 'linkedin_insight',
};

const SAMPLE_PAYLOAD: Record<EcommerceEventName, Record<string, unknown>> = {
  purchase: {
    transaction_id: 'GP-2026-1001',
    value: 129.9,
    currency: 'EUR',
    tax: 20.74,
    shipping: 0,
    items: [{ item_id: 'prod_1', item_name: 'Beispielprodukt', price: 129.9, quantity: 1 }],
  },
  add_to_cart: {
    value: 129.9,
    currency: 'EUR',
    items: [{ item_id: 'prod_1', item_name: 'Beispielprodukt', price: 129.9, quantity: 1 }],
  },
  begin_checkout: {
    value: 129.9,
    currency: 'EUR',
    items: [{ item_id: 'prod_1', item_name: 'Beispielprodukt', price: 129.9, quantity: 1 }],
  },
  view_item: {
    value: 129.9,
    currency: 'EUR',
    items: [{ item_id: 'prod_1', item_name: 'Beispielprodukt', price: 129.9, quantity: 1 }],
  },
  sign_up: { method: 'email' },
  generate_lead: { value: 0, currency: 'EUR' },
};

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20';

function newId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function withDefaults(events: ConversionEvent[], updatedAt: string): ConversionEvent[] {
  return EVENT_ORDER.map(
    (name) =>
      events.find((event) => event.event === name) ?? {
        id: `evt_${name}`,
        event: name,
        enabled: false,
        destinations: [],
        custom_params: {},
        updated_at: updatedAt,
      }
  );
}

type Props = {
  config: TrackingConfig;
  saving: boolean;
  onSave: (events: ConversionEvent[]) => Promise<boolean>;
};

export function EventsPanel({ config, saving, onSave }: Props) {
  const [events, setEvents] = useState<ConversionEvent[]>(() => withDefaults(config.events, config.updated_at));
  const [paramTexts, setParamTexts] = useState<Record<string, string>>({});
  const [paramErrors, setParamErrors] = useState<Record<string, string>>({});
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    const next = withDefaults(config.events, config.updated_at);
    setEvents(next);
    setDirty(false);
    const texts: Record<string, string> = {};
    next.forEach((event) => {
      texts[event.event] = JSON.stringify(event.custom_params ?? {}, null, 2);
    });
    setParamTexts(texts);
    setParamErrors({});
  }, [config.events, config.updated_at]);

  const scriptsByVendor = useMemo(() => {
    const map = new Map<TrackingVendor, TrackingScript[]>();
    config.scripts.forEach((script) => {
      const list = map.get(script.vendor) ?? [];
      list.push(script);
      map.set(script.vendor, list);
    });
    return map;
  }, [config.scripts]);

  const patchEvent = (name: EcommerceEventName, changes: Partial<ConversionEvent>) => {
    setEvents((current) =>
      current.map((event) =>
        event.event === name
          ? { ...event, ...changes, updated_at: new Date().toISOString() }
          : event
      )
    );
    setDirty(true);
  };

  const patchDestination = (
    name: EcommerceEventName,
    destinationId: string,
    changes: Partial<EventDestination>
  ) => {
    setEvents((current) =>
      current.map((event) =>
        event.event === name
          ? {
              ...event,
              destinations: event.destinations.map((destination) =>
                destination.id === destinationId ? { ...destination, ...changes } : destination
              ),
              updated_at: new Date().toISOString(),
            }
          : event
      )
    );
    setDirty(true);
  };

  const addDestination = (name: EcommerceEventName) => {
    const destination: EventDestination = {
      id: newId('dst'),
      vendor: 'ga4',
      enabled: true,
    };
    setEvents((current) =>
      current.map((event) =>
        event.event === name
          ? {
              ...event,
              destinations: [...event.destinations, destination],
              updated_at: new Date().toISOString(),
            }
          : event
      )
    );
    setDirty(true);
  };

  const removeDestination = (name: EcommerceEventName, destinationId: string) => {
    setEvents((current) =>
      current.map((event) =>
        event.event === name
          ? {
              ...event,
              destinations: event.destinations.filter((destination) => destination.id !== destinationId),
              updated_at: new Date().toISOString(),
            }
          : event
      )
    );
    setDirty(true);
  };

  const updateParams = (name: EcommerceEventName, raw: string) => {
    setParamTexts((current) => ({ ...current, [name]: raw }));
    setDirty(true);
    if (!raw.trim()) {
      setParamErrors((current) => ({ ...current, [name]: '' }));
      patchEvent(name, { custom_params: {} });
      return;
    }
    try {
      const parsed = JSON.parse(raw) as unknown;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('Ein JSON-Objekt wird erwartet.');
      }
      const sanitized: Record<string, string | number | boolean> = {};
      Object.entries(parsed as Record<string, unknown>).forEach(([key, value]) => {
        if (['string', 'number', 'boolean'].includes(typeof value)) {
          sanitized[key] = value as string | number | boolean;
        }
      });
      setParamErrors((current) => ({ ...current, [name]: '' }));
      patchEvent(name, { custom_params: sanitized });
    } catch (error) {
      setParamErrors((current) => ({
        ...current,
        [name]: error instanceof Error ? error.message : 'Ungültiges JSON.',
      }));
    }
  };

  const handleSave = async () => {
    if (Object.values(paramErrors).some(Boolean)) return;
    const ok = await onSave(events);
    if (ok) setDirty(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-sky-200 bg-sky-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-bold text-sky-900">Ereignisse und Ziele</p>
          <p className="mt-1 text-xs leading-relaxed text-sky-800">
            Jedes Ereignis wird erst gesendet, wenn die Consent-Kategorie des verknüpften Scripts freigegeben ist.
            Ohne verknüpftes Script gilt die Kategorie <code>marketing</code>.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={!dirty || saving || Object.values(paramErrors).some(Boolean)}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Save size={14} /> {saving ? 'Speichern…' : 'Ereignisse speichern'}
        </button>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {events.map((event) => {
          const meta = EVENT_META[event.event];
          const enabledDestinations = event.destinations.filter((destination) => destination.enabled);
          const linked = enabledDestinations.some((destination) => destination.script_id);
          const badge = enabledDestinations.length === 0 ? 'nicht verbunden' : linked ? 'verbunden' : 'manuell';

          return (
            <section key={event.event} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <header className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-black text-slate-900">{meta.label}</h3>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        badge === 'verbunden'
                          ? 'bg-emerald-100 text-emerald-700'
                          : badge === 'manuell'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {badge}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500">{meta.description}</p>
                  <code className="mt-1 inline-block text-[10px] text-slate-400">{event.event}</code>
                </div>
                <button
                  type="button"
                  onClick={() => patchEvent(event.event, { enabled: !event.enabled })}
                  className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition ${
                    event.enabled ? 'bg-emerald-500' : 'bg-slate-300'
                  }`}
                  aria-label={event.enabled ? 'Ereignis deaktivieren' : 'Ereignis aktivieren'}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition ${
                      event.enabled ? 'translate-x-4' : 'translate-x-1'
                    }`}
                  />
                </button>
              </header>

              <div className={event.enabled ? 'mt-4 space-y-3' : 'mt-4 space-y-3 opacity-50'}>
                {event.destinations.map((destination) => {
                  const mappedVendor = VENDOR_SCRIPT[destination.vendor];
                  const linkedScripts = mappedVendor ? scriptsByVendor.get(mappedVendor) ?? [] : [];
                  return (
                    <div key={destination.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                      <div className="grid gap-2 sm:grid-cols-2">
                        <select
                          className={inputClass}
                          value={destination.vendor}
                          onChange={(e) =>
                            patchDestination(event.event, destination.id, {
                              vendor: e.target.value as EventDestinationVendor,
                              script_id: undefined,
                              send_to: undefined,
                            })
                          }
                        >
                          {DESTINATION_VENDORS.map((vendor) => (
                            <option key={vendor.value} value={vendor.value}>
                              {vendor.label}
                            </option>
                          ))}
                        </select>

                        {mappedVendor ? (
                          <select
                            className={inputClass}
                            value={destination.script_id ?? ''}
                            onChange={(e) =>
                              patchDestination(event.event, destination.id, {
                                script_id: e.target.value || undefined,
                              })
                            }
                          >
                            <option value="">Kein Script verknüpft</option>
                            {linkedScripts.map((script) => (
                              <option key={script.id} value={script.id}>
                                {script.name}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-500">
                            <Unplug size={13} /> Nur DataLayer + CustomEvent
                          </div>
                        )}

                        {destination.vendor === 'google_ads' && (
                          <input
                            className={inputClass}
                            placeholder="AW-123456789/AbCdEf"
                            value={destination.send_to ?? ''}
                            onChange={(e) =>
                              patchDestination(event.event, destination.id, { send_to: e.target.value })
                            }
                          />
                        )}

                        <input
                          className={inputClass}
                          placeholder="Ereignisname überschreiben (optional)"
                          value={destination.event_name ?? ''}
                          onChange={(e) =>
                            patchDestination(event.event, destination.id, {
                              event_name: e.target.value || undefined,
                            })
                          }
                        />
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <label className="flex items-center gap-2 text-[11px] font-semibold text-slate-600">
                          <input
                            type="checkbox"
                            checked={destination.enabled}
                            onChange={(e) =>
                              patchDestination(event.event, destination.id, { enabled: e.target.checked })
                            }
                            className="h-3.5 w-3.5 rounded border-slate-300 text-emerald-600"
                          />
                          Ziel aktiv
                        </label>
                        <button
                          type="button"
                          onClick={() => removeDestination(event.event, destination.id)}
                          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 size={12} /> Entfernen
                        </button>
                      </div>
                    </div>
                  );
                })}

                <button
                  type="button"
                  onClick={() => addDestination(event.event)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 px-3 py-2 text-[11px] font-bold text-slate-600 transition hover:border-emerald-400 hover:text-emerald-700"
                >
                  <Plus size={13} /> Ziel hinzufügen
                </button>

                <div>
                  <label className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
                    <Link2 size={12} /> Zusätzliche Parameter (JSON)
                  </label>
                  <textarea
                    className={`${inputClass} min-h-[92px] font-mono text-[11px]`}
                    value={paramTexts[event.event] ?? '{}'}
                    onChange={(e) => updateParams(event.event, e.target.value)}
                  />
                  {paramErrors[event.event] && (
                    <p className="mt-1 text-[10px] text-rose-600">{paramErrors[event.event]}</p>
                  )}
                  <details className="mt-2">
                    <summary className="cursor-pointer text-[10px] font-semibold text-slate-400">
                      Normalisiertes Payload anzeigen
                    </summary>
                    <pre className="mt-1 max-h-32 overflow-auto rounded-lg bg-slate-900 p-2 font-mono text-[10px] text-slate-100">
                      {JSON.stringify(SAMPLE_PAYLOAD[event.event], null, 2)}
                    </pre>
                  </details>
                </div>
              </div>

              {!event.enabled && (
                <p className="mt-3 text-[10px] font-semibold text-slate-400">
                  Deaktiviert – es werden keine Daten für dieses Ereignis gesendet.
                </p>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
