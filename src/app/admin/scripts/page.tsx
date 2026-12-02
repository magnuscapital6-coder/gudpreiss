'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  Code2,
  FileJson,
  History,
  Loader2,
  Plus,
  Radio,
  RefreshCw,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type {
  ConversionEvent,
  TrackingConfig,
  TrackingScript,
} from '@/types/tracking';
import { useToast } from '@/context/toast-context';
import { ScriptTable } from './_components/ScriptTable';
import { ScriptForm } from './_components/ScriptForm';
import { EventsPanel } from './_components/EventsPanel';
import { ImportExportPanel } from './_components/ImportExportPanel';
import { AuditPanel } from './_components/AuditPanel';

type Tab = 'scripts' | 'events' | 'import_export' | 'audit';

const TABS: Array<{ id: Tab; label: string; icon: LucideIcon }> = [
  { id: 'scripts', label: 'Scripts', icon: Code2 },
  { id: 'events', label: 'Ereignisse', icon: Radio },
  { id: 'import_export', label: 'Import/Export', icon: FileJson },
  { id: 'audit', label: 'Journal', icon: History },
];

type AuditOperation = {
  action: 'create' | 'update' | 'delete' | 'duplicate' | 'import' | 'reorder' | 'toggle';
  target: string;
  summary?: string;
};

type ApiResponse = {
  success: boolean;
  config?: TrackingConfig;
  error?: string;
  message?: string;
  issues?: Array<{ path?: Array<string | number>; message?: string }>;
};

function newId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function AdminScriptsPage() {
  const { success: toastSuccess, error: toastError } = useToast();
  const [config, setConfig] = useState<TrackingConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('scripts');
  const [editing, setEditing] = useState<TrackingScript | null | undefined>(undefined);
  const [loadError, setLoadError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const response = await fetch('/api/admin/tracking', { cache: 'no-store' });
      const json = (await response.json()) as ApiResponse;
      if (!response.ok || !json.success || !json.config) {
        throw new Error(json.message || json.error || 'Laden fehlgeschlagen.');
      }
      setConfig(json.config);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unbekannter Fehler';
      setLoadError(message);
      toastError('Tracking-Konfiguration konnte nicht geladen werden', message);
    } finally {
      setLoading(false);
    }
  }, [toastError]);

  useEffect(() => {
    void load();
  }, [load]);

  const persist = useCallback(
    async (next: TrackingConfig, operation: AuditOperation, message: string): Promise<boolean> => {
      if (!config) return false;
      setSaving(true);
      try {
        const response = await fetch('/api/admin/tracking', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            config: next,
            expectedVersion: config.version,
            operation,
          }),
        });
        const json = (await response.json()) as ApiResponse;

        if (response.status === 409) {
          if (json.config) setConfig(json.config);
          toastError(
            'Die Konfiguration wurde zwischenzeitlich geändert',
            'Bitte prüfen Sie die aktuelle Version und speichern Sie erneut.'
          );
          return false;
        }

        if (!response.ok || !json.success || !json.config) {
          const issue = json.issues?.find((entry) => entry.message);
          const detail = issue
            ? `${(issue.path ?? []).join('.')}: ${issue.message}`
            : json.message || json.error || 'Speichern fehlgeschlagen.';
          throw new Error(detail);
        }

        setConfig(json.config);
        toastSuccess(message, 'Tracking gespeichert');
        return true;
      } catch (error) {
        toastError('Speichern fehlgeschlagen', error instanceof Error ? error.message : 'Unbekannter Fehler');
        return false;
      } finally {
        setSaving(false);
      }
    },
    [config, toastError, toastSuccess]
  );

  const handleSaveScript = async (updated: TrackingScript): Promise<boolean> => {
    if (!config) return false;
    const isNew = !config.scripts.some((script) => script.id === updated.id);
    const scripts = isNew
      ? [...config.scripts, { ...updated, order: config.scripts.length }]
      : config.scripts.map((script) => (script.id === updated.id ? updated : script));

    const ok = await persist(
      { ...config, scripts },
      { action: isNew ? 'create' : 'update', target: updated.name },
      isNew ? `„${updated.name}“ wurde erstellt.` : `„${updated.name}“ wurde aktualisiert.`
    );
    if (ok) setEditing(undefined);
    return ok;
  };

  const handleDeleteScript = async (script: TrackingScript) => {
    if (!config) return;
    if (!window.confirm(`Script „${script.name}“ wirklich löschen?`)) return;

    const scripts = config.scripts.filter((entry) => entry.id !== script.id);
    const events = config.events.map((event) => ({
      ...event,
      destinations: event.destinations.map((destination) =>
        destination.script_id === script.id ? { ...destination, script_id: undefined } : destination
      ),
    }));

    await persist(
      { ...config, scripts, events },
      { action: 'delete', target: script.name },
      `„${script.name}“ wurde gelöscht.`
    );
  };

  const handleDuplicateScript = async (script: TrackingScript) => {
    if (!config) return;
    const now = new Date().toISOString();
    const copy: TrackingScript = {
      ...script,
      id: newId('scr'),
      name: `${script.name} (Kopie)`,
      enabled: false,
      order: config.scripts.length,
      created_at: now,
      updated_at: now,
    };
    await persist(
      { ...config, scripts: [...config.scripts, copy] },
      { action: 'duplicate', target: script.name },
      `„${script.name}“ wurde dupliziert.`
    );
  };

  const handleToggleScript = async (script: TrackingScript) => {
    if (!config) return;
    const scripts = config.scripts.map((entry) =>
      entry.id === script.id
        ? { ...entry, enabled: !entry.enabled, updated_at: new Date().toISOString() }
        : entry
    );
    await persist(
      { ...config, scripts },
      { action: 'toggle', target: script.name },
      `„${script.name}“ wurde ${script.enabled ? 'deaktiviert' : 'aktiviert'}.`
    );
  };

  const handleMoveScript = async (script: TrackingScript, direction: -1 | 1) => {
    if (!config) return;
    const ordered = [...config.scripts].sort((a, b) => a.order - b.order);
    const index = ordered.findIndex((entry) => entry.id === script.id);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= ordered.length) return;

    [ordered[index], ordered[target]] = [ordered[target], ordered[index]];
    const scripts = ordered.map((entry, order) => ({ ...entry, order }));

    await persist(
      { ...config, scripts },
      { action: 'reorder', target: script.name },
      'Reihenfolge wurde gespeichert.'
    );
  };

  const handleSaveEvents = async (events: ConversionEvent[]): Promise<boolean> => {
    if (!config) return false;
    return persist(
      { ...config, events },
      { action: 'update', target: 'Ereignis-Konfiguration' },
      'Ereignisse wurden gespeichert.'
    );
  };

  const handleImport = async (imported: TrackingConfig): Promise<boolean> => {
    if (!config) return false;
    return persist(
      {
        ...config,
        scripts: imported.scripts,
        events: imported.events,
      },
      {
        action: 'import',
        target: 'Tracking-Konfiguration',
        summary: `${imported.scripts.length} Scripts, ${imported.events.length} Ereignisse`,
      },
      'Die Konfiguration wurde importiert.'
    );
  };

  const sortedScripts = config ? [...config.scripts].sort((a, b) => a.order - b.order) : [];
  const activeScripts = sortedScripts.filter((script) => script.enabled).length;
  const consentScripts = sortedScripts.filter(
    (script) => script.enabled && script.consent_category !== 'necessary'
  ).length;

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">Scripts &amp; Tracking</h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-500">
            Verwalten Sie Analyse-, Marketing- und Conversion-Scripts ohne Code-Änderung. Jedes Script wird erst
            nach der passenden Consent-Kategorie geladen.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void load()}
            disabled={loading || saving}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Aktualisieren
          </button>
          {activeTab === 'scripts' && (
            <button
              type="button"
              onClick={() => setEditing(null)}
              disabled={!config || saving}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-500 disabled:opacity-50"
            >
              <Plus size={14} /> Script hinzufügen
            </button>
          )}
        </div>
      </header>

      {loading && !config ? (
        <div className="flex items-center justify-center rounded-2xl border border-slate-200 bg-white py-20">
          <Loader2 className="animate-spin text-emerald-600" size={28} />
        </div>
      ) : !config ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6">
          <div className="flex items-start gap-2 text-sm font-bold text-rose-800">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            Konfiguration nicht verfügbar
          </div>
          <p className="mt-2 text-xs text-rose-700">{loadError}</p>
          <button
            type="button"
            onClick={() => void load()}
            className="mt-3 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-500"
          >
            Erneut versuchen
          </button>
        </div>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Aktive Scripts</p>
              <p className="mt-1 text-2xl font-black text-slate-900">{activeScripts}</p>
              <p className="mt-1 text-[11px] text-slate-500">von {sortedScripts.length} konfiguriert</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Consent-pflichtig</p>
              <p className="mt-1 text-2xl font-black text-slate-900">{consentScripts}</p>
              <p className="mt-1 text-[11px] text-slate-500">werden ohne Einwilligung blockiert</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Letzte Änderung</p>
              <p className="mt-2 text-sm font-bold text-slate-900">{formatDate(config.updated_at)}</p>
              <p className="mt-1 text-[11px] text-slate-500">Version {config.version}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1 rounded-2xl border border-slate-200 bg-white p-1 shadow-sm">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon size={14} />
                  {tab.label}
                  {tab.id === 'scripts' && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                        active ? 'bg-white/20' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {sortedScripts.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {activeTab === 'scripts' && (
            <ScriptTable
              scripts={sortedScripts}
              onEdit={(script) => setEditing(script)}
              onDelete={(script) => void handleDeleteScript(script)}
              onDuplicate={(script) => void handleDuplicateScript(script)}
              onMove={(script, direction) => void handleMoveScript(script, direction)}
              onToggle={(script) => void handleToggleScript(script)}
            />
          )}

          {activeTab === 'events' && (
            <EventsPanel config={config} saving={saving} onSave={handleSaveEvents} />
          )}

          {activeTab === 'import_export' && (
            <ImportExportPanel config={config} saving={saving} onImport={handleImport} />
          )}

          {activeTab === 'audit' && <AuditPanel audit={config.audit} />}

          {editing !== undefined && (
            <ScriptForm
              initial={editing}
              onSave={handleSaveScript}
              onCancel={() => setEditing(undefined)}
            />
          )}
        </>
      )}
    </div>
  );
}
