import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const upsertResult: { error: any } = { error: null };

vi.mock('@supabase/supabase-js', () => ({
  createClient: () => {
    const selectChain: any = {
      eq: () => selectChain,
      or: () => selectChain,
      limit: async () => ({ data: [], error: null }),
      single: async () => ({ data: null, error: null }),
      maybeSingle: async () => ({ data: null, error: null }),
      // ensureSeeded awaits the builder to read `{ count }`; >0 means seeded.
      then: (resolve: any) => resolve({ count: 1, data: [], error: null }),
    };
    return {
      from: () => ({
        select: () => selectChain,
        upsert: async () => upsertResult,
        update: async () => upsertResult,
        delete: () => ({ eq: async () => upsertResult }),
      }),
    };
  },
}));

const PRODUCT_ID = 'prod-import-1787572439171-0020';

describe('updateProduct must not swallow a rejected write', () => {
  let updateProduct: typeof import('@/lib/db/db-provider').updateProduct;

  beforeEach(async () => {
    upsertResult.error = null;
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://unit-test.supabase.co');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'eyJunit-test-anon-key');
    vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'eyJunit-test-service-role');
    vi.resetModules();
    ({ updateProduct } = await import('@/lib/db/db-provider'));
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  // The regression: PostgREST answers a RLS rejection with `{ error }` instead
  // of throwing. The old code never inspected it, so the admin form showed
  // "Produkt gespeichert" although the row was never written.
  it('rejects when the upsert returns an error instead of resolving successfully', async () => {
    upsertResult.error = {
      message: 'new row violates row-level security policy for table "products"',
      code: '42501',
    };

    await expect(updateProduct(PRODUCT_ID, { name: 'PlayStation 5 Pro' })).rejects.toThrow(
      /Failed to persist product/
    );
  });

  it('includes the RLS hint when the write fell back to the anon key', async () => {
    vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', '');
    vi.resetModules();
    const mod = await import('@/lib/db/db-provider');

    upsertResult.error = { message: 'permission denied', code: '42501' };

    await expect(mod.updateProduct(PRODUCT_ID, { name: 'PlayStation 5 Pro' })).rejects.toThrow(
      /SUPABASE_SERVICE_ROLE_KEY/
    );
  });

  it('resolves and returns the merged product when the write succeeds', async () => {
    upsertResult.error = null;

    const updated = await updateProduct(PRODUCT_ID, { name: 'PlayStation 5 Pro (Neu)' });

    expect(updated?.id).toBe(PRODUCT_ID);
    expect(updated?.name).toBe('PlayStation 5 Pro (Neu)');
  });
});
