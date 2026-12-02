'use client';

import React, { useRef, useState } from 'react';
import { AlertTriangle, Download, FileJson, Upload } from 'lucide-react';
import type { TrackingConfig } from '@/types/tracking';
import { validateTrackingConfig } from '@/lib/tracking/schema';

type Props = {
  config: TrackingConfig;
  saving: boolean;
  onImport: (config: TrackingConfig) => Promise<boolean>;
};

function downloadConfig(config: TrackingConfig) {
  const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `tracking-config-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function ImportExportPanel({ config, saving, onImport }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState('');
  const [pending, setPending] = useState<TrackingConfig | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const readFile = async (file: File) => {
    setFileName(file.name);
    setPending(null);
    setError(null);
    setSuccess(null);
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as unknown;
      const validated = validateTrackingConfig(parsed);
      setPending(validated);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Die Datei konnte nicht gelesen werden.');
    }
  };

  const applyImport = async () => {
    if (!pending) return;
    const confirmed = window.confirm(
      `Import bestätigen?\n\n${pending.scripts.length} Scripts und ${pending.events.length} Ereignis-Konfigurationen werden übernommen. Die aktuelle Konfiguration wird ersetzt.`
    );
    if (!confirmed) return;

    const ok = await onImport(pending);
    if (ok) {
      setSuccess(
        `Import erfolgreich: ${pending.scripts.length} Scripts und ${pending.events.length} Ereignisse übernommen.`
      );
      setPending(null);
      setFileName('');
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2 text-sm font-black text-slate-900">
          <Download size={16} /> Export
        </div>
        <p className="mt-2 text-xs leading-relaxed text-slate-500">
          Laden Sie die vollständige Tracking-Konfiguration als JSON-Datei herunter. Die Datei enthält Scripts,
          Ereignisse und das Audit-Journal, aber keine Zugangsdaten.
        </p>
        <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-slate-50 px-2 py-3">
            <dt className="text-[10px] uppercase tracking-wide text-slate-400">Scripts</dt>
            <dd className="text-lg font-black text-slate-900">{config.scripts.length}</dd>
          </div>
          <div className="rounded-xl bg-slate-50 px-2 py-3">
            <dt className="text-[10px] uppercase tracking-wide text-slate-400">Ereignisse</dt>
            <dd className="text-lg font-black text-slate-900">{config.events.length}</dd>
          </div>
          <div className="rounded-xl bg-slate-50 px-2 py-3">
            <dt className="text-[10px] uppercase tracking-wide text-slate-400">Version</dt>
            <dd className="text-lg font-black text-slate-900">{config.version}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => downloadConfig(config)}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-slate-800"
        >
          <Download size={14} /> JSON herunterladen
        </button>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2 text-sm font-black text-slate-900">
          <Upload size={16} /> Import
        </div>
        <p className="mt-2 text-xs leading-relaxed text-slate-500">
          Importieren Sie eine zuvor exportierte JSON-Datei. Die Datei wird vollständig validiert, bevor etwas
          gespeichert wird. Ungültige Dateien werden nie übernommen.
        </p>

        <input
          ref={inputRef}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void readFile(file);
          }}
        />

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-4 flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-6 text-center transition hover:border-emerald-400 hover:bg-emerald-50/40"
        >
          <FileJson size={22} className="text-slate-400" />
          <span className="text-xs font-bold text-slate-700">JSON-Datei auswählen</span>
          <span className="text-[11px] text-slate-400">{fileName || 'tracking-config-YYYY-MM-DD.json'}</span>
        </button>

        {error && (
          <div className="mt-3 flex items-start gap-2 rounded-xl bg-rose-50 px-3 py-2.5 text-[11px] text-rose-700">
            <AlertTriangle size={14} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <p className="mt-3 rounded-xl bg-emerald-50 px-3 py-2.5 text-[11px] font-semibold text-emerald-700">
            {success}
          </p>
        )}

        {pending && (
          <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-3 text-[11px] text-amber-900">
            <p className="font-bold">Bereit zum Import</p>
            <p className="mt-1">
              {pending.scripts.length} Scripts · {pending.events.length} Ereignisse · Version {pending.version}
            </p>
            <button
              type="button"
              onClick={applyImport}
              disabled={saving}
              className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-amber-500 disabled:opacity-50"
            >
              <Upload size={12} /> {saving ? 'Importieren…' : 'Import übernehmen'}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
