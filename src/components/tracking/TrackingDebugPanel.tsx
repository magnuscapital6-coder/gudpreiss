'use client';

import React, { useEffect, useState } from 'react';
import { Bug, X } from 'lucide-react';
import type { ConsentState } from '@/types/privacy';
import type { TrackingConfig } from '@/types/tracking';
import type { BlockedScript } from '@/lib/tracking/inject';

type Props = {
  config: TrackingConfig;
  consent: ConsentState;
  injectedIds: string[];
  blocked: BlockedScript[];
  pathname: string;
};

type TrackedEvent = { event: string; payload: unknown; at: string };

export function TrackingDebugPanel({ config, consent, injectedIds, blocked, pathname }: Props) {
  const [open, setOpen] = useState(true);
  const [events, setEvents] = useState<TrackedEvent[]>([]);

  useEffect(() => {
    const onTrack = (event: Event) => {
      const detail = (event as CustomEvent<{ event: string; payload: unknown }>).detail;
      if (!detail) return;
      setEvents((current) => [
        { event: detail.event, payload: detail.payload, at: new Date().toLocaleTimeString() },
        ...current,
      ].slice(0, 20));
    };
    window.addEventListener('gudpreiss:tracking', onTrack);
    return () => window.removeEventListener('gudpreiss:tracking', onTrack);
  }, []);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-4 right-4 z-[120] rounded-full bg-slate-900 p-3 text-white shadow-lg"
        aria-label="Tracking-Debug öffnen"
      >
        <Bug size={18} />
      </button>
    );
  }

  const consentEntries = [
    ['preferences', consent.preferences],
    ['statistics', consent.statistics],
    ['marketing', consent.marketing],
    ['personalization_ai', consent.personalization_ai],
  ] as const;

  return (
    <aside className="fixed bottom-4 right-4 z-[120] w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-700 bg-slate-900 text-slate-100 shadow-2xl">
      <header className="flex items-center justify-between border-b border-slate-700 px-4 py-3">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Bug size={16} /> Tracking Debug
        </div>
        <button type="button" onClick={() => setOpen(false)} aria-label="Schließen" className="text-slate-400 hover:text-white">
          <X size={16} />
        </button>
      </header>

      <div className="max-h-[70vh] space-y-4 overflow-y-auto px-4 py-3 text-xs">
        <section>
          <p className="mb-1 font-semibold text-slate-300">Seite</p>
          <code className="text-emerald-300">{pathname}</code>
        </section>

        <section>
          <p className="mb-1 font-semibold text-slate-300">Consent</p>
          <div className="grid grid-cols-2 gap-1">
            {consentEntries.map(([name, granted]) => (
              <span key={name} className={granted ? 'text-emerald-400' : 'text-slate-500'}>
                {granted ? '✓' : '✗'} {name}
              </span>
            ))}
          </div>
        </section>

        <section>
          <p className="mb-1 font-semibold text-slate-300">
            Scripts ({injectedIds.length} geladen / {config.scripts.length} konfiguriert)
          </p>
          <ul className="space-y-1">
            {config.scripts.map((script) => {
              const blockedEntry = blocked.find((entry) => entry.script.id === script.id);
              const loaded = injectedIds.includes(script.id);
              return (
                <li key={script.id} className="flex items-center justify-between gap-2">
                  <span className="truncate">{script.name}</span>
                  <span className={loaded ? 'text-emerald-400' : blockedEntry ? 'text-amber-400' : 'text-slate-500'}>
                    {loaded ? 'geladen' : blockedEntry ? blockedEntry.reason : 'inaktiv'}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <section>
          <p className="mb-1 font-semibold text-slate-300">Events ({events.length})</p>
          {events.length === 0 ? (
            <p className="text-slate-500">Noch keine Events.</p>
          ) : (
            <ul className="space-y-1">
              {events.map((entry, index) => (
                <li key={`${entry.event}-${index}`} className="flex items-center justify-between gap-2">
                  <span className="text-sky-300">{entry.event}</span>
                  <span className="text-slate-500">{entry.at}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <button
          type="button"
          onClick={() => {
            // eslint-disable-next-line no-console
            console.log('[tracking] dataLayer', (window as { dataLayer?: unknown[] }).dataLayer ?? []);
          }}
          className="w-full rounded-lg border border-slate-700 px-3 py-2 text-slate-300 hover:bg-slate-800"
        >
          DataLayer in Konsole anzeigen
        </button>
      </div>
    </aside>
  );
}
