'use client';

import React, { useMemo, useState } from 'react';
import { History } from 'lucide-react';
import type { AuditAction, AuditEntry } from '@/types/tracking';

const ACTION_LABELS: Record<AuditAction, string> = {
  create: 'Erstellt',
  update: 'Geändert',
  delete: 'Gelöscht',
  duplicate: 'Dupliziert',
  import: 'Importiert',
  reorder: 'Sortiert',
  toggle: 'Aktiviert/Deaktiviert',
};

const ACTION_STYLES: Record<AuditAction, string> = {
  create: 'bg-emerald-100 text-emerald-700',
  update: 'bg-sky-100 text-sky-700',
  delete: 'bg-rose-100 text-rose-700',
  duplicate: 'bg-violet-100 text-violet-700',
  import: 'bg-amber-100 text-amber-700',
  reorder: 'bg-slate-100 text-slate-600',
  toggle: 'bg-teal-100 text-teal-700',
};

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function AuditPanel({ audit }: { audit: AuditEntry[] }) {
  const [filter, setFilter] = useState<'all' | AuditAction>('all');

  const entries = useMemo(
    () => (filter === 'all' ? audit : audit.filter((entry) => entry.action === filter)),
    [audit, filter]
  );

  const actions = useMemo(() => {
    const unique = new Set(audit.map((entry) => entry.action));
    return (Object.keys(ACTION_LABELS) as AuditAction[]).filter((action) => unique.has(action));
  }, [audit]);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-sm font-black text-slate-900">
            <History size={16} /> Journal
          </h2>
          <p className="mt-1 text-[11px] text-slate-500">
            Die letzten 200 Änderungen an der Tracking-Konfiguration.
          </p>
        </div>
        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value as 'all' | AuditAction)}
          className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-700 outline-none focus:border-emerald-500"
        >
          <option value="all">Alle Aktionen</option>
          {actions.map((action) => (
            <option key={action} value={action}>
              {ACTION_LABELS[action]}
            </option>
          ))}
        </select>
      </div>

      {entries.length === 0 ? (
        <div className="px-5 py-12 text-center">
          <p className="text-sm font-semibold text-slate-700">Noch keine Einträge</p>
          <p className="mt-1 text-xs text-slate-500">
            Sobald ein Script oder Ereignis geändert wird, erscheint es hier.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-xs">
            <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Zeitpunkt</th>
                <th className="px-5 py-3">Akteur</th>
                <th className="px-5 py-3">Aktion</th>
                <th className="px-5 py-3">Ziel</th>
                <th className="px-5 py-3">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {entries.map((entry) => (
                <tr key={entry.id}>
                  <td className="whitespace-nowrap px-5 py-3 text-slate-600">{formatDate(entry.timestamp)}</td>
                  <td className="px-5 py-3 text-slate-700">{entry.actor}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        ACTION_STYLES[entry.action]
                      }`}
                    >
                      {ACTION_LABELS[entry.action]}
                    </span>
                  </td>
                  <td className="px-5 py-3 font-semibold text-slate-800">{entry.target}</td>
                  <td className="px-5 py-3 text-slate-500">{entry.summary || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
