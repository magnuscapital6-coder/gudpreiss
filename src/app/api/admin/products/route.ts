import { NextRequest, NextResponse } from 'next/server';
import { createProduct, updateProduct, deleteProduct } from '@/lib/db/db-provider';
import { getServerSession } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

// Product writes used to run in the browser with the anon key. The `products`
// table is read-only for that role, and PostgREST returns `{ error }` instead
// of throwing, so the admin UI reported success while nothing was saved. All
// mutations now go through this server route, which uses the service role.

async function requireAdmin() {
  const session = await getServerSession();
  return session.isAdmin;
}

export async function POST(request: NextRequest) {
  try {
    if (!(await requireAdmin())) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json({ success: false, error: 'Invalid product payload' }, { status: 400 });
    }

    const product = await createProduct(body);
    return NextResponse.json({ success: true, product }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create product' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    if (!(await requireAdmin())) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json({ success: false, error: 'Invalid product payload' }, { status: 400 });
    }

    const { id, ...productData } = body;
    if (!id || typeof id !== 'string') {
      return NextResponse.json({ success: false, error: 'Product id is required' }, { status: 400 });
    }

    const product = await updateProduct(id, productData);
    if (!product) {
      return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, product });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update product' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    if (!(await requireAdmin())) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const id = request.nextUrl.searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: 'Product id is required' }, { status: 400 });
    }

    const removed = await deleteProduct(id);
    if (!removed) {
      return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to delete product' },
      { status: 500 }
    );
  }
}
