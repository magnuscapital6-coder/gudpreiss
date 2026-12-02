'use client';

import React, { useMemo, useState } from 'react';
import { Eye, Save, X } from 'lucide-react';
import type {
  PresetField,
} from '@/lib/tracking/presets';
import { PRESETS, buildScript, createScriptDraft } from '@/lib/tracking/presets';
import type { TrackingScript, TrackingVendor } from '@/types/tracking';

type Props = {
  initial: TrackingScript | null;
  onSave: (script: TrackingScript) => Promise<boolean>;
  onCancel: () => void;
};

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20';

const labelClass = 'mb-1 block text-xs font-semibold text-slate-700';

function newId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `scr_${crypto.randomUUID()}`;
  }
  return `scr_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function toLocalInput(value?: string): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 16);
}

function fromLocalInput(value: string): string | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

function fieldValue(script: TrackingScript, field: PresetField): string {
  if (script.vendor === 'custom_html' && field.name === 'code') return script.custom?.code ?? '';
  if (script.vendor === 'custom_external' && field.name === 'src') return script.custom?.src ?? '';
  return String(script.settings[field.name] ?? '');
}

export function ScriptForm({ initial, onSave, onCancel }: Props) {
  const [draft, setDraft] = useState<TrackingScript | null>(initial);
  const [patternsText, setPatternsText] = useState(initial?.pages.patterns.join('\n') ?? '');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const preset = draft ? PRESETS[draft.vendor] : null;
  const snippet = useMemo(() => (draft ? buildScript(draft) : null), [draft]);

  if (!draft || !preset) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 p-4">
        <div className="w-full max-w-3xl rounded-3xl bg-white p-6 shadow-2xl">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900">Script hinzufügen</h2>
              <p className="text-xs text-slate-500">Wählen Sie den Anbieter oder ein freies Script.</p>
            </div>
            <button type="button" onClick={onCancel} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
              <X size={18} />
            </button>
          </div>
          <div className="grid max-h-[70vh] grid-cols-2 gap-3 overflow-y-auto sm:grid-cols-3">
            {(Object.keys(PRESETS) as TrackingVendor[]).map((vendor) => (
              <button
                key={vendor}
                type="button"
                onClick={() => {
                  setDraft(createScriptDraft(vendor, newId()));
                  setPatternsText('');
                }}
                className="rounded-2xl border border-slate-200 p-4 text-left transition hover:border-emerald-400 hover:bg-emerald-50/40"
              >
                <p className="text-sm font-bold text-slate-900">{PRESETS[vendor].label}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-500">{PRESETS[vendor].description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const update = (changes: Partial<TrackingScript>) => setDraft((current) => (current ? { ...current, ...changes } : current));

  const writeField = (field: PresetField, value: string | boolean) => {
    setDraft((current) => {
      if (!current) return current;
      if (current.vendor === 'custom_html' && field.name === 'code') {
        return { ...current, custom: { ...current.custom, code: String(value) } };
      }
      if (current.vendor === 'custom_external' && field.name === 'src') {
        return { ...current, custom: { ...current.custom, src: String(value) } };
      }
      if (field.type === 'boolean') {
        return { ...current, custom: { ...current.custom, [field.name]: Boolean(value) } };
      }
      return { ...current, settings: { ...current.settings, [field.name]: String(value) } };
    });
  };

  const handleVendorChange = (vendor: TrackingVendor) => {
    setDraft(createScriptDraft(vendor, draft.id));
    setPatternsText('');
    setError(null);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft.name.trim()) {
      setError('Bitte geben Sie einen Namen ein.');
      return;
    }

    const patterns = patternsText
      .split('\n')
      .map((pattern) => pattern.trim())
      .filter(Boolean);
    if (draft.pages.mode !== 'all' && patterns.length === 0) {
      setError('Bitte geben Sie mindestens ein Seitenmuster an.');
      return;
    }

    if (draft.enabled) {
      if (draft.vendor === 'custom_external') {
        const src = draft.custom?.src?.trim() ?? '';
        if (!src) {
          setError('Bitte geben Sie eine URL für das externe Script an.');
          return;
        }
        if (!src.startsWith('/') && !src.startsWith('https://')) {
          setError('Externe Scripts müssen über HTTPS oder einen relativen Pfad geladen werden.');
          return;
        }
      }
      if (draft.vendor === 'custom_html' && !draft.custom?.code?.trim()) {
        setError('Bitte geben Sie den Code für das Custom-Script an.');
        return;
      }
      const missing = preset.fields.find(
        (field) => field.required && !fieldValue(draft, field).trim() && field.type !== 'boolean'
      );
      if (missing) {
        setError(`Bitte füllen Sie das Feld „${missing.label}“ aus.`);
        return;
      }
    }

    setError(null);
    setSaving(true);
    const updated: TrackingScript = {
      ...draft,
      name: draft.name.trim(),
      pages: { ...draft.pages, patterns },
      schedule:
        draft.schedule?.from || draft.schedule?.until
          ? { from: draft.schedule?.from, until: draft.schedule?.until }
          : undefined,
      updated_at: new Date().toISOString(),
    };
    const ok = await onSave(updated);
    setSaving(false);
    if (!ok) setError('Speichern fehlgeschlagen. Bitte prüfen Sie die Eingaben.');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-slate-900/40 p-4">
      <form onSubmit={handleSubmit} className="my-6 w-full max-w-3xl rounded-3xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h2 className="text-lg font-black text-slate-900">
              {initial ? 'Script bearbeiten' : 'Script hinzufügen'}
            </h2>
            <p className="text-xs text-slate-500">{preset.label}</p>
          </div>
          <button type="button" onClick={onCancel} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-5 px-6 py-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Name</label>
              <input className={inputClass} value={draft.name} onChange={(e) => update({ name: e.target.value })} />
            </div>
            <div>
              <label className={labelClass}>Anbieter</label>
              <select className={inputClass} value={draft.vendor} onChange={(e) => handleVendorChange(e.target.value as TrackingVendor)}>
                {(Object.keys(PRESETS) as TrackingVendor[]).map((vendor) => (
                  <option key={vendor} value={vendor}>
                    {PRESETS[vendor].label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {preset.fields.map((field) => (
            <div key={field.name}>
              {field.type === 'boolean' ? (
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={Boolean(draft.custom?.[field.name as 'async' | 'defer'])}
                    onChange={(e) => writeField(field, e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-emerald-600"
                  />
                  {field.label}
                </label>
              ) : (
                <>
                  <label className={labelClass}>
                    {field.label}
                    {field.required ? ' *' : ''}
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea
                      className={`${inputClass} min-h-[140px] font-mono text-xs`}
                      placeholder={field.placeholder}
                      value={fieldValue(draft, field)}
                      onChange={(e) => writeField(field, e.target.value)}
                    />
                  ) : (
                    <input
                      className={inputClass}
                      placeholder={field.placeholder}
                      value={fieldValue(draft, field)}
                      onChange={(e) => writeField(field, e.target.value)}
                    />
                  )}
                  {field.help && <p className="mt-1 text-[11px] text-slate-400">{field.help}</p>}
                </>
              )}
            </div>
          ))}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Platzierung</label>
              <select
                className={inputClass}
                value={draft.placement}
                onChange={(e) => update({ placement: e.target.value as TrackingScript['placement'] })}
              >
                <option value="head">Head</option>
                <option value="body_start">Anfang &lt;body&gt;</option>
                <option value="body_end">Ende &lt;body&gt;</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Consent-Kategorie</label>
              <select
                className={inputClass}
                value={draft.consent_category}
                onChange={(e) => update({ consent_category: e.target.value as TrackingScript['consent_category'] })}
              >
                <option value="necessary">necessary (immer aktiv)</option>
                <option value="preferences">preferences</option>
                <option value="statistics">statistics</option>
                <option value="marketing">marketing</option>
                <option value="personalization_ai">personalization_ai</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Geräte</label>
              <select
                className={inputClass}
                value={draft.devices}
                onChange={(e) => update({ devices: e.target.value as TrackingScript['devices'] })}
              >
                <option value="all">Alle Geräte</option>
                <option value="desktop">Desktop</option>
                <option value="tablet">Tablet</option>
                <option value="mobile">Mobil</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Seiten</label>
              <select
                className={inputClass}
                value={draft.pages.mode}
                onChange={(e) => update({ pages: { ...draft.pages, mode: e.target.value as TrackingScript['pages']['mode'] } })}
              >
                <option value="all">Alle Seiten</option>
                <option value="include">Nur diese Seiten</option>
                <option value="exclude">Außer diesen Seiten</option>
              </select>
            </div>
          </div>

          {draft.pages.mode !== 'all' && (
            <div>
              <label className={labelClass}>Seitenmuster (eine pro Zeile)</label>
              <textarea
                className={`${inputClass} min-h-[90px] font-mono text-xs`}
                placeholder={'/checkout/**\n/shop/*'}
                value={patternsText}
                onChange={(e) => setPatternsText(e.target.value)}
              />
              <p className="mt-1 text-[11px] text-slate-400">
                <code>*</code> entspricht einem Pfadsegment, <code>**</code> beliebig vielen.
              </p>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Aktiv ab (optional)</label>
              <input
                type="datetime-local"
                className={inputClass}
                value={toLocalInput(draft.schedule?.from)}
                onChange={(e) => update({ schedule: { ...draft.schedule, from: fromLocalInput(e.target.value) } })}
              />
            </div>
            <div>
              <label className={labelClass}>Aktiv bis (optional)</label>
              <input
                type="datetime-local"
                className={inputClass}
                value={toLocalInput(draft.schedule?.until)}
                onChange={(e) => update({ schedule: { ...draft.schedule, until: fromLocalInput(e.target.value) } })}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Notizen (optional)</label>
            <textarea
              className={`${inputClass} min-h-[60px]`}
              value={draft.notes ?? ''}
              onChange={(e) => update({ notes: e.target.value })}
            />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-700">
              <Eye size={14} /> Vorschau des generierten Codes
            </p>
            {snippet?.src && <p className="mb-1 break-all font-mono text-[11px] text-sky-700">src: {snippet.src}</p>}
            {snippet?.code ? (
              <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-all rounded-lg bg-slate-900 p-3 font-mono text-[11px] text-slate-100">
                {snippet.code}
              </pre>
            ) : (
              <p className="text-[11px] text-slate-500">Noch kein Code – füllen Sie die Felder aus.</p>
            )}
          </div>

          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={draft.enabled}
              onChange={(e) => update({ enabled: e.target.checked })}
              className="h-4 w-4 rounded border-slate-300 text-emerald-600"
            />
            Script aktivieren
          </label>

          <div className="rounded-xl bg-amber-50 px-4 py-3 text-[11px] leading-relaxed text-amber-800">
            Custom-Scripts werden im Browser jedes Besuchers ausgeführt. Hinterlegen Sie niemals Passwörter,
            API-Secrets oder personenbezogene Daten – der Code ist öffentlich sichtbar.
          </div>

          {error && <p className="rounded-xl bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">{error}</p>}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-slate-100 px-6 py-4">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Abbrechen
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500 disabled:opacity-60"
          >
            <Save size={14} /> {saving ? 'Speichern…' : 'Speichern'}
          </button>
        </div>
      </form>
    </div>
  );
}
