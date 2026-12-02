'use client';

import React from 'react';
import { ArrowDown, ArrowUp, Copy, Pencil, Trash2 } from 'lucide-react';
import type { TrackingScript } from '@/types/tracking';
import { PRESETS } from '@/lib/tracking/presets';

type Props = {
  scripts: TrackingScript[];
  onEdit: (script: TrackingScript) => void;
  onDelete: (script: TrackingScript) => void;
  onDuplicate: (script: TrackingScript) => void;
  onMove: (script: TrackingScript, direction: -1 | 1) => void;
  onToggle: (script: TrackingScript) => void;
};

function pagesLabel(script: TrackingScript): string {
  if (script.pages.mode === 'all') return 'Alle Seiten';
  const count = script.pages.patterns.length;
  return script.pages.mode === 'include' ? `${count} Seite(n) eingeschlossen` : `${count} Seite(n) ausgeschlossen`;
}

function deviceLabel(script: TrackingScript): string {
  return script.devices === 'all' ? 'Alle Geräte' : script.devices;
}

export function ScriptTable({ scripts, onEdit, onDelete, onDuplicate, onMove, onToggle }: Props) {
  if (scripts.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <p className="text-sm font-semibold text-slate-700">Noch keine Scripts konfiguriert</p>
        <p className="mt-1 text-xs text-slate-500">
          Fügen Sie ein Google-, Meta- oder eigenes Script hinzu. Es wird erst nach dem passenden Consent geladen.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-xs">
          <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Reihenfolge</th>
              <th className="px-4 py-3">Script</th>
              <th className="px-4 py-3">Platzierung</th>
              <th className="px-4 py-3">Consent</th>
              <th className="px-4 py-3">Zielgruppe</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Aktionen</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {scripts.map((script, index) => (
              <tr key={script.id} className="align-middle">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onMove(script, -1)}
                      disabled={index === 0}
                      className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30"
                      aria-label="Nach oben"
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onMove(script, 1)}
                      disabled={index === scripts.length - 1}
                      className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30"
                      aria-label="Nach unten"
                    >
                      <ArrowDown size={14} />
                    </button>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <p className="font-semibold text-slate-900">{script.name}</p>
                  <p className="text-[11px] text-slate-500">{PRESETS[script.vendor]?.label ?? script.vendor}</p>
                </td>
                <td className="px-4 py-3 text-slate-600">{script.placement}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-600">
                    {script.consent_category}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-600">
                  <p>{pagesLabel(script)}</p>
                  <p className="text-[11px] text-slate-400">{deviceLabel(script)}</p>
                </td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => onToggle(script)}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition ${
                      script.enabled ? 'bg-emerald-500' : 'bg-slate-300'
                    }`}
                    aria-label={script.enabled ? 'Deaktivieren' : 'Aktivieren'}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition ${
                        script.enabled ? 'translate-x-4' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => onEdit(script)}
                      className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                      aria-label="Bearbeiten"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDuplicate(script)}
                      className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                      aria-label="Duplizieren"
                    >
                      <Copy size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(script)}
                      className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                      aria-label="Löschen"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
