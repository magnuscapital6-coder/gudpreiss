import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyValue } from '@/lib/cookie-signing';

// Old French product slugs from the imported catalogue -> new German slugs.
// Keep in sync with the rename applied to the `products.slug` column.
function germanProductSlug(slug: string): string {
  let next = slug;
  next = next.replace(/^hp-645a-toner-laserjet-authentique$/, 'hp-645a-toner-laserjet-original');
  next = next.replace(/^cartouche-de-toner-noir-authentique-hp-37a$/, 'hp-37a-tonerpatrone-schwarz-original');
  next = next.replace(/^imac-m1-24-pouces-8-go-ram-512-go-ssd$/, 'imac-m1-24-zoll-8gb-ram-512gb-ssd');
  next = next.replace(/^hp-27-pouces-all-in-one-27$/, 'hp-27-zoll-all-in-one-27');
  next = next.replace(/^macbook-pro-m5-14-pouces$/, 'macbook-pro-m5-14-zoll');
  next = next.replace(/^macbook-air-m4-136-pouces$/, 'macbook-air-m4-13-6-zoll');
  next = next.replace(/^macbook-air-m2-13-pouces$/, 'macbook-air-m2-13-zoll');
  next = next.replace(/^macbook-air-m3-15-pouces$/, 'macbook-air-m3-15-zoll');
  next = next.replace(/^tapis-de-course-pioneer-senior-mains-courantes$/, 'laufband-pioneer-senior-mit-handlaeufen');
  next = next.replace(/^tapis-de-course-pliable-/, 'laufband-klappbar-');
  next = next.replace(/^tapis-de-course-/, 'laufband-');
  next = next.replace(/^tapis-course-/, 'laufband-');
  next = next.replace(/^velo-dappartement-pliable-/, 'heimtrainer-klappbar-');
  next = next.replace(/^velo-dappartement-/, 'heimtrainer-');
  next = next.replace(/^velo-indoor-cycling-bh-duke-h920e-moniteur$/, 'indoor-cycling-bh-duke-h920e-mit-monitor');
  next = next.replace(/^velo-indoor-cycling-/, 'indoor-cycling-');
  next = next.replace(/^velo-indoor-/, 'indoor-cycling-');
  next = next.replace(/^machine-a-compter-/, 'banknotenzaehler-');
  next = next.replace(/^cartouche-dencre-/, 'tintenpatrone-');
  next = next.replace(/-pouces$/, '-zoll');
  next = next.replace(/-pouces-/, '-zoll-');
  next = next.replace(/-noir$/, '-schwarz');
  next = next.replace(/-gris$/, '-grau');
  return next;
}

/**
 * Check if the user has a valid admin session.
 *
 * Checks both sb-access-token and gudpreiss_auth_user cookies.
 * Both MUST be HMAC-signed. Unsigned or forged cookies are rejected.
 */
async function isAdminSession(request: NextRequest): Promise<boolean> {
  // 1. Signed session token (sb-access-token)
  const sbToken = request.cookies.get('sb-access-token')?.value;
  if (sbToken) {
    try {
      const verified = await verifyValue(sbToken);
      if (verified) {
        const session = JSON.parse(decodeURIComponent(verified));
        return session?.role === 'admin' || session?.role === 'manager';
      }
    } catch {
      // Invalid signature — reject
    }
  }

  // 2. Auth cookie (HMAC-signed)
  const authCookie = request.cookies.get('gudpreiss_auth_user')?.value;
  if (!authCookie) {
    return false;
  }

  try {
    const verified = await verifyValue(authCookie);
    if (!verified) return false;
    const profile = JSON.parse(decodeURIComponent(verified));
    return profile?.role === 'admin' || profile?.role === 'manager';
  } catch {
    return false;
  }
}

/**
 * Check if the user has any valid session (admin or customer).
 */
async function hasSession(request: NextRequest): Promise<boolean> {
  // 1. Signed session token (sb-access-token)
  const sbToken = request.cookies.get('sb-access-token')?.value;
  if (sbToken) {
    try {
      const verified = await verifyValue(sbToken);
      if (verified) return true;
    } catch {
      // Invalid signature — reject
    }
  }

  // 2. Auth cookie (HMAC-signed)
  const authCookie = request.cookies.get('gudpreiss_auth_user')?.value;
  if (!authCookie) return false;

  try {
    const verified = await verifyValue(authCookie);
    return !!verified;
  } catch {
    return false;
  }
}

const GERMAN_ADMIN_ROUTE_ALIASES: Record<string, string> = {
  '/admin/Kategorien': '/admin/categories',
  '/admin/kategorien': '/admin/categories',
  '/admin/Bestellungen': '/admin/orders',
  '/admin/bestellungen': '/admin/orders',
  '/admin/Lagerbestand': '/admin/inventory',
  '/admin/lagerbestand': '/admin/inventory',
  '/admin/Marketing': '/admin/marketing',
  '/admin/marketing': '/admin/marketing',
  '/admin/Bewertungen': '/admin/reviews',
  '/admin/bewertungen': '/admin/reviews',
  '/admin/Kunden': '/admin/customers',
  '/admin/kunden': '/admin/customers',
  '/admin/Medien': '/admin/media',
  '/admin/medien': '/admin/media',
  '/admin/Produkte': '/admin/products',
  '/admin/produkte': '/admin/products',
  '/admin/Blog': '/admin/blog',
};

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // ── /shop/<old-french-slug> → 308 to the German slug ─────
  if (path.startsWith('/shop/')) {
    const slug = decodeURIComponent(path.slice('/shop/'.length));
    const nextSlug = germanProductSlug(slug);
    if (nextSlug !== slug) {
      const url = request.nextUrl.clone();
      url.pathname = `/shop/${nextSlug}`;
      return NextResponse.redirect(url, 308);
    }
    return NextResponse.next();
  }

  // ── /admin → require admin role ──────────────────────────
  if (path.startsWith('/admin')) {
    if (!(await isAdminSession(request))) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = '/login';
      loginUrl.searchParams.set('redirect', path);
      return NextResponse.redirect(loginUrl);
    }

    // Rewrite German admin route aliases to underlying English pages
    const targetAlias = GERMAN_ADMIN_ROUTE_ALIASES[path];
    if (targetAlias) {
      const rewriteUrl = request.nextUrl.clone();
      rewriteUrl.pathname = targetAlias;
      return NextResponse.rewrite(rewriteUrl);
    }

    return NextResponse.next();
  }

  // ── /account → require any authenticated user ────────────
  if (path.startsWith('/account')) {
    if (!(await hasSession(request))) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = '/login';
      loginUrl.searchParams.set('redirect', path);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/account/:path*', '/shop/:path*'],
};
