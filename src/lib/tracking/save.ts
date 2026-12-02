import { randomUUID } from 'crypto';
import type { AuditAction, AuditEntry, TrackingConfig } from '@/types/tracking';

export type AuditOperation = {
  action: AuditAction;
  target: string;
  summary?: string;
};

const AUDIT_ACTIONS: AuditAction[] = [
  'create',
  'update',
  'delete',
  'duplicate',
  'import',
  'reorder',
  'toggle',
];

export function buildAuditEntry(operation: AuditOperation, actor: string): AuditEntry {
  return {
    id: `aud_${randomUUID()}`,
    timestamp: new Date().toISOString(),
    actor,
    action: operation.action,
    target: operation.target,
    summary: operation.summary,
  };
}

/** Derive a readable audit operation when the client did not provide one. */
export function summarizeOperation(previous: TrackingConfig, next: TrackingConfig): AuditOperation {
  const before = new Map(previous.scripts.map((script) => [script.id, script]));
  const after = new Map(next.scripts.map((script) => [script.id, script]));

  let added = 0;
  let removed = 0;
  let changed = 0;
  for (const id of after.keys()) if (!before.has(id)) added += 1;
  for (const id of before.keys()) if (!after.has(id)) removed += 1;
  for (const [id, script] of after) {
    const old = before.get(id);
    if (old && JSON.stringify(old) !== JSON.stringify(script)) changed += 1;
  }

  const eventsChanged = JSON.stringify(previous.events) !== JSON.stringify(next.events);
  const parts: string[] = [];
  if (added) parts.push(`${added} hinzugefügt`);
  if (removed) parts.push(`${removed} entfernt`);
  if (changed) parts.push(`${changed} geändert`);
  if (eventsChanged) parts.push('Ereignisse geändert');

  return {
    action: 'update',
    target: 'Tracking-Konfiguration',
    summary: parts.length > 0 ? parts.join(', ') : 'Keine inhaltliche Änderung',
  };
}

export function isAuditOperation(value: unknown): value is AuditOperation {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<AuditOperation>;
  return (
    typeof candidate.action === 'string' &&
    AUDIT_ACTIONS.includes(candidate.action as AuditAction) &&
    typeof candidate.target === 'string' &&
    candidate.target.length > 0 &&
    (candidate.summary === undefined || typeof candidate.summary === 'string')
  );
}

/**
 * Validate the optimistic version against the stored config, then return the
 * next config with an incremented version and a prepended audit entry.
 */
export function applySave(
  stored: TrackingConfig,
  incoming: TrackingConfig,
  expectedVersion: number,
  operation: AuditOperation,
  actor: string
): TrackingConfig {
  if (stored.version !== expectedVersion) throw new Error('VERSION_CONFLICT');
  return {
    version: expectedVersion + 1,
    updated_at: new Date().toISOString(),
    scripts: incoming.scripts,
    events: incoming.events,
    audit: [buildAuditEntry(operation, actor), ...stored.audit].slice(0, 200),
  };
}
