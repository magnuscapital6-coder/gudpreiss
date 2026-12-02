import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { z } from 'zod';
import { getServerSession } from '@/lib/supabase/server';
import { getTrackingConfig, saveTrackingConfig } from '@/lib/tracking/store';
import { TRACKING_CACHE_TAG } from '@/lib/tracking/store-cache';
import { trackingConfigSchema } from '@/lib/tracking/schema';
import { applySave, isAuditOperation, summarizeOperation, type AuditOperation } from '@/lib/tracking/save';
import type { TrackingConfig } from '@/types/tracking';

export const dynamic = 'force-dynamic';

async function requireManager() {
  const session = await getServerSession();
  return session.isAdmin ? session : null;
}

export async function GET() {
  const session = await requireManager();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const config = await getTrackingConfig();
    return NextResponse.json(
      { success: true, config },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    console.error('[API /api/admin/tracking GET error]:', error);
    return NextResponse.json({ success: false, error: 'Server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const session = await requireManager();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const incoming = trackingConfigSchema.parse(body.config) as TrackingConfig;
    const expectedVersion = Number(body.expectedVersion);
    if (!Number.isInteger(expectedVersion) || expectedVersion < 0) {
      return NextResponse.json(
        { success: false, error: 'VALIDATION_ERROR', issues: [{ path: ['expectedVersion'], message: 'Ungültige Version.' }] },
        { status: 400 }
      );
    }

    const stored = await getTrackingConfig();
    if (stored.version !== expectedVersion) {
      return NextResponse.json(
        { success: false, error: 'VERSION_CONFLICT', config: stored },
        { status: 409, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const operation: AuditOperation = isAuditOperation(body.operation)
      ? body.operation
      : summarizeOperation(stored, incoming);

    const next = applySave(stored, incoming, expectedVersion, operation, session.email ?? 'unknown');
    await saveTrackingConfig(next);
    revalidateTag(TRACKING_CACHE_TAG);

    return NextResponse.json({ success: true, config: next }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'VALIDATION_ERROR', issues: error.issues },
        { status: 400 }
      );
    }
    if (error instanceof Error && error.message === 'VERSION_CONFLICT') {
      return NextResponse.json(
        { success: false, error: 'VERSION_CONFLICT', config: await getTrackingConfig() },
        { status: 409 }
      );
    }
    if (error instanceof Error && error.message === 'SUPABASE_SERVICE_ROLE_REQUIRED') {
      return NextResponse.json(
        {
          success: false,
          error: 'SERVICE_ROLE_REQUIRED',
          message: 'SUPABASE_SERVICE_ROLE_KEY fehlt. Die Tracking-Konfiguration kann nicht gespeichert werden.',
        },
        { status: 503 }
      );
    }
    console.error('[API /api/admin/tracking PUT error]:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Server error' },
      { status: 500 }
    );
  }
}
