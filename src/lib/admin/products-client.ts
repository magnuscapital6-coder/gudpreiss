import type { Product } from '@/types';

// Admin product mutations must run server-side: the browser only has the anon
// key, which the read-only RLS policy on `products` rejects. These helpers call
// the admin-guarded route so the service role performs the write and a real
// failure is surfaced to the UI instead of a false "saved" toast.

async function request<T>(input: RequestInfo, init: RequestInit, fallback: string): Promise<T> {
  let response: Response;
  try {
    response = await fetch(input, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...(init.headers || {}) },
      credentials: 'same-origin',
    });
  } catch (err: any) {
    throw new Error(err?.message || fallback);
  }

  let payload: any = null;
  try {
    payload = await response.json();
  } catch {
    // Non-JSON response (proxy error page, ...). Keep the status message.
  }

  if (!response.ok || payload?.success === false) {
    if (response.status === 401) {
      throw new Error('Nicht angemeldet oder keine Admin-Rechte.');
    }
    throw new Error(payload?.error || `${fallback} (HTTP ${response.status})`);
  }

  return payload as T;
}

export async function createProductAdmin(productData: Partial<Product>): Promise<Product> {
  const payload = await request<{ product: Product }>(
    '/api/admin/products',
    { method: 'POST', body: JSON.stringify(productData) },
    'Produkt konnte nicht erstellt werden'
  );
  return payload.product;
}

export async function updateProductAdmin(
  id: string,
  productData: Partial<Product>
): Promise<Product> {
  const payload = await request<{ product: Product }>(
    '/api/admin/products',
    { method: 'PATCH', body: JSON.stringify({ id, ...productData }) },
    'Produkt konnte nicht gespeichert werden'
  );
  return payload.product;
}

export async function deleteProductAdmin(id: string): Promise<void> {
  await request<{ success: true }>(
    `/api/admin/products?id=${encodeURIComponent(id)}`,
    { method: 'DELETE' },
    'Produkt konnte nicht gelöscht werden'
  );
}
