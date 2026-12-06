import { INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_BRANDS, INITIAL_BANNERS, INITIAL_REVIEWS, INITIAL_COUPONS, INITIAL_BLOG_POSTS, INITIAL_ORDERS, DEFAULT_STORE_SETTINGS } from './initial-data';
import { Product, Category, Brand, Banner, Review, Coupon, BlogPost, Order, StoreSettings, LegalPage } from '@/types';
import { createClient } from '@supabase/supabase-js';

// Valid SVG placeholder for missing images (properly encoded data URI)
const SVG_PLACEHOLDER = 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E';

// Initialize Supabase Client if environment variables are provided
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const isSupabaseConfigured = Boolean(
  supabaseUrl.startsWith('http') &&
  supabaseKey &&
  !supabaseKey.includes('mock') &&
  (supabaseKey.startsWith('eyJ') || supabaseKey.startsWith('sb_'))
);
const supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseKey) : null;

// Admin client (service role) for server-side write operations.
// RLS protected tables (orders, coupons, ...) must be written via the
// service role key, which bypasses RLS. Created lazily, server-only.
type SupabaseClientT = NonNullable<typeof supabase>;
let _adminClient: SupabaseClientT | null = null;
function getAdminClient(): SupabaseClientT | null {
  if (_adminClient) return _adminClient;
  // Never resolve on the client bundle (no SERVICE key there).
  if (typeof window !== 'undefined') return null;
  try {
    const key = process.env['SUPABASE_SERVICE_ROLE_KEY'];
    if (!key || !supabaseUrl) return null;
    _adminClient = createClient(supabaseUrl, key, {
      auth: { autoRefreshToken: false, persistSession: false },
    }) as SupabaseClientT;
    return _adminClient;
  } catch {
    return null;
  }
}
// Data client: uses the service role on the server (bypasses RLS), falls
// back to the anon client on the browser (RLS applies).
function getDataClient(): SupabaseClientT | null {
  return getAdminClient() ?? supabase;
}

// Products imported from the shop systems only carry a `category_id`; the
// `category_name` column was left empty. Cards, feeds and analytics read the
// latter, so derive it from the category table whenever the stored value is
// missing instead of showing a blank category.
const CATEGORY_NAME_BY_ID = new Map(
  INITIAL_CATEGORIES.map((category) => [category.id, category.name])
);

function resolveCategoryName(categoryId?: string | null, categoryName?: string | null): string {
  if (categoryName && categoryName.trim()) return categoryName;
  if (categoryId) return CATEGORY_NAME_BY_ID.get(categoryId) || '';
  return '';
}


// In-Memory store fallback to guarantee 100% reliable execution in dev & testing
let memoryProducts: Product[] = INITIAL_PRODUCTS.map((product) => ({
  ...product,
  category_name: resolveCategoryName(product.category_id, product.category_name),
}));
let memoryCategories: Category[] = [...INITIAL_CATEGORIES];
let memoryBrands: Brand[] = [...INITIAL_BRANDS];
let memoryBanners: Banner[] = [...INITIAL_BANNERS];
let memoryReviews: Review[] = [...INITIAL_REVIEWS];
let memoryCoupons: Coupon[] = [...INITIAL_COUPONS];
let memoryBlogPosts: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Die besten E-Bikes & Elektrofahrräder 2026: Kaufberater & Vergleich',
    slug: 'beste-e-bikes-elektrofahrraeder-2026',
    excerpt: 'Welches E-Bike passt zu Ihrem Fahrstil? Entdecken Sie die Top-Modelle von CUBE, SCOTT und Haibike mit Bosch CX Antrieben im großen GudPreiss Test.',
    content: `## Einleitung: Die E-Bike Revolution im Jahr 2026

Elektrofahrräder haben das Mobilitätsverhalten in Deutschland nachhaltig verändert. Egal ob tägliches Pendeln in der Stadt, sportliche Ausfahrten im Gelände oder ausgedehnte Wochenendtouren: Moderne E-Bikes bieten dank leistungsstarker Akkus und intelligenter Motoren eine unvergleichliche Freiheit.

In unserem großen **[GudPreiss E-Bike Kaufberater](/shop?category=e-bikes)** stellen wir Ihnen die wichtigsten Kriterien für die perfekte Wahl vor und vergleichen die aktuellen Spitzenmodelle führender Hersteller wie **SCOTT, CUBE und Haibike**.

---

## 1. Worauf müssen Sie beim E-Bike Kauf achten?

Wer heute ein E-Bike kaufen möchte, steht vor einer großen Auswahl verschiedener Kategorien und Antriebssysteme. Hier sind die 4 wichtigsten Kaufkriterien im Überblick:

### A. Der passende Motortyp (Bosch Performance CX vs. Yamaha)
Der Motor ist das Herzstück jedes E-Bikes. Hersteller wie Bosch setzen mit der Performance Line CX Serie Maßstäbe in Sachen Drehmoment (bis zu 85 Nm) und feinfühliger Unterstützung.

### B. Akkukapazität & Reichweite (625Wh bis 800Wh)
Für lange Touren empfiehlt sich ein integrierter Akku mit mindestens 625 Wh oder 800 Wh Kapazität. Damit erreichen Sie mühelos Reichweiten von über 120 Kilometern pro Ladung.

### C. Rahmenform & Ergonomie
Ob Tiefeinsteiger (Wave-Rahmen), Diamantrahmen für Herren oder sportliches E-MTB Hardtail: Die richtige Rahmengeometrie garantiert schmerzfreies Fahren auch auf langen Strecken.

---

## 2. Unsere Top-Empfehlung: SCOTT Aspect eRIDE 930

Für Geländefahrer und Tourenliebhaber ist das **[SCOTT Aspect eRIDE 930](/shop/scott-aspect-eride-930)** unser absoluter Testsieger. 

- **Motor**: Bosch Performance CX (85 Nm)
- **Akku**: PowerTube 625Wh
- **Schaltung**: SRAM Eagle 12-Gang
- **Besonderheit**: Extrem robuster Aluminiumrahmen und hervorragende Dämpfung.

👉 **[Jetzt Produktdetails ansehen & SCOTT Aspect eRIDE 930 bei GudPreiss kaufen](/shop/scott-aspect-eride-930)**

---

## 3. Vor- und Nachteile im Vergleich

| E-Bike Kategorie | Ideal geeignet für | Preisbereich bei GudPreiss |
| :--- | :--- | :--- |
| **E-MTB Hardtail** | Sportliche Touren & Waldwege | Ab 2.499 € |
| **E-Trekkingbike** | Langstrecken, Pendeln & Alltag | Ab 2.199 € |
| **E-Citybike** | Stadtverkehr & Einkäufe | Ab 1.899 € |

---

## Fazit & Kaufempfehlung

Ein gutes E-Bike ist eine Investition in Ihre Gesundheit und Mobilität. Profitieren Sie bei **GudPreiss** von schnellem Versand aus Deutschland, 30 Tagen Rückgaberecht und persönlichem Support!`,
    cover_image: 'https://elektrofahrrad.de/media/3c/42/de/1756805204/108420-Cube-Reaction-Hybrid-Race-800-polarlight-n-prism-2026-EBike-Hardtail-Mountainbike-00.jpg',
    author_name: 'GudPreiss Redaktion',
    category: 'E-Bikes',
    tags: ['E-Bike', 'SCOTT', 'Bosch CX', 'Kaufberater'],
    status: 'published',
    published_at: new Date().toISOString(),
    seo_title: 'Die besten E-Bikes 2026: Kaufberater & Test - GudPreiss',
    seo_description: 'E-Bike Kaufberater 2026: Alle Testsieger von SCOTT, CUBE & Haibike im Vergleich. Jetzt Top-Angebote bei GudPreiss entdecken!',
    keywords: ['E-Bike Test 2026', 'SCOTT E-Bike', 'CUBE E-Bike', 'Kaufberater E-Bike', 'GudPreiss'],
    seo_score: 96,
    read_time_minutes: 6,
    featured: true,
  },
  {
    id: 'post-2',
    title: 'PlayStation 5 Pro im Praxistest: Raytracing & 4K Gaming auf neuem Niveau',
    slug: 'playstation-5-pro-praxistest-review',
    excerpt: 'Lohnt sich das Upgrade auf die PS5 Pro? Wir haben Grafikleistung, PSSR Upscaling und Ladezeiten im ausführlichen Testbericht analysiert.',
    content: `## Einleitung: Die leistungsstärkste Konsole auf dem Markt

Mit der Einführung der **[PlayStation 5 Pro](/shop/playstation-5-pro-konsole)** hebt Sony das Konsolengaming auf ein bisher unerreichtes Level. Höhere Bildraten bei gleichzeitig voller 4K-Auflösung, erweitertes Raytracing und das KI-gestützte Upscaling PSSR (PlayStation Spectral Super Resolution) machen die Pro-Variante zum Traum jedes Gamers.

In diesem ausführlichen Testbericht beleuchten wir alle Vorteile der Konsole und zeigen Ihnen, wo Sie die Konsole und das beste Zubehör bei **GudPreiss** sichern können.

---

## 1. Was ist neu bei der PS5 Pro?

Im Vergleich zur regulären PS5 Slim bietet die Pro-Version entscheidende Hardware-Upgrades:

- **67% mehr Compute Units**: Die Grafikkarte liefert bis zu 45% schnelleres Rendering.
- **Fortgeschrittenes Raytracing**: Dynamische Lichtreflexionen und Schattenwurf mit doppelter bis dreifacher Geschwindigkeit.
- **2 TB NVMe SSD integriert**: Doppelter Speicherplatz ab Werk für Ihre Spielebibliothek.
- **Wi-Fi 7 Unterstützung**: Extrem schnelle Online-Downloads und stabilere Verbindung.

---

## 2. DualSense Edge & Must-Have Zubehör

Um das volle Potenzial der **[PS5 Pro](/shop/playstation-5-pro-konsole)** auszuschöpfen, empfiehlt sich die Kombination mit dem offiziellen Pro-Equipment:

- **[DualSense Edge Wireless Controller](/shop/dualsense-edge-wireless-controller)**: Mit anpassbaren Tasten, austauschbaren Stick-Modulen und Trigger-Stopps für kompetitives Gaming.
- **[PlayStation VR2 Headset](/shop/playstation-vr2-headset)**: Next-Gen VR-Erlebnis mit OLED 4K HDR Displays und Augen-Tracking.

👉 **[Jetzt PS5 Konsolen & Zubehör bei GudPreiss entdecken](/shop?category=playstation-konsolen)**

---

## Fazit: Für wen lohnt sich der Kauf?

Die PS5 Pro richtet sich an anspruchsvolle Spieler, die keine Kompromisse bei Bildrate und Grafikqualität eingehen wollen. Bestellen Sie Ihre Konsole jetzt bei GudPreiss mit garantiert schnellem Versand!`,
    cover_image: SVG_PLACEHOLDER,
    author_name: 'GudPreiss Redaktion',
    category: 'Gaming',
    tags: ['PS5 Pro', 'PlayStation', 'DualSense Edge', 'Testbericht'],
    status: 'published',
    published_at: new Date().toISOString(),
    seo_title: 'PS5 Pro im Test: Lohnt sich der Kauf? - GudPreiss',
    seo_description: 'Ausführlicher Testbericht zur PlayStation 5 Pro: PSSR, Raytracing, Ladezeiten & Zubehör im Vergleich. Jetzt bei GudPreiss bestellen!',
    keywords: ['PS5 Pro Test', 'PlayStation 5 Pro kaufen', 'DualSense Edge', 'GudPreiss'],
    seo_score: 95,
    read_time_minutes: 5,
    featured: false,
  }
];
let memoryOrders: Order[] = [...INITIAL_ORDERS];
let memorySettings: StoreSettings = { ...DEFAULT_STORE_SETTINGS };

// Synchronize Next.js Server Revalidation if running on server
async function triggerRevalidation(paths: string[]) {
  try {
    if (typeof window === 'undefined') {
      const { revalidatePath } = await import('next/cache');
      for (const p of paths) {
        revalidatePath(p);
      }
    }
  } catch (err) {
    // Non-blocking cache revalidation attempt — log for debugging
    if (process.env.NODE_ENV === 'development') {
      console.warn('[DB] Revalidation failed:', err);
    }
  }
}

/**
 * Log Supabase errors in development, silently ignore in production.
 * This helps debugging while keeping the fallback behavior.
 */
function logSupabaseError(operation: string, err: unknown) {
  if (process.env.NODE_ENV === 'development') {
    console.warn(`[DB] Supabase ${operation} failed, using memory fallback:`, err);
  }
}

function withTimeout<T>(promiseLike: PromiseLike<T>, ms = 300): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Supabase Timeout')), ms);
    Promise.resolve(promiseLike)
      .then((res) => {
        clearTimeout(timer);
        resolve(res);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

// ── Auto-seed Supabase when tables are empty ─────────────────
let seeded = false;

async function ensureSeeded() {
  if (seeded || !supabase) return;
  const dataClient = getDataClient();
  if (!dataClient) return;
  try {
    const { count } = await dataClient.from('categories').select('*', { count: 'exact', head: true });
    if (count && count > 0) { seeded = true; return; }

    console.log('[DB] Supabase tables empty — seeding initial data...');

    // Seed categories
    const catRows = INITIAL_CATEGORIES.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      description: c.description || '',
      image_url: c.image_url || SVG_PLACEHOLDER,
      active: c.active,
      sort_order: c.sort_order,
    }));
    await dataClient.from('categories').upsert(catRows, { onConflict: 'id' });

    // Seed products (in batches of 50)
    for (let i = 0; i < INITIAL_PRODUCTS.length; i += 50) {
      const batch = INITIAL_PRODUCTS.slice(i, i + 50).map((p) => ({
        id: p.id,
        name: p.name,
        slug: p.slug,
        description: p.description || '',
        short_description: p.short_description || '',
        sku: p.sku || '',
        gtin: p.gtin || '',
        mpn: p.mpn || '',
        google_product_category: p.google_product_category || '',
        condition: p.condition || 'new',
        brand_id: p.brand_id,
        brand_name: p.brand_name || '',
        category_id: p.category_id,
        category_name: resolveCategoryName(p.category_id, p.category_name),
        price: p.price,
        compare_at_price: p.compare_at_price,
        cost_price: p.cost_price,
        stock: p.stock,
        low_stock_threshold: p.low_stock_threshold,
        status: p.status,
        featured: p.featured,
        best_seller: p.best_seller,
        new_arrival: p.new_arrival,
        on_sale: p.on_sale,
        weight_kg: p.weight_kg,
        images: p.images,
      }));
      await dataClient.from('products').upsert(batch, { onConflict: 'id' });
    }

    // Seed store_settings (key-value table).
    // `ignoreDuplicates` is essential: an unconditional upsert on key='store'
    // replaces the whole value_json, wiping the IBAN/BIC/bank details an admin
    // configured. Only fill the row when it does not exist yet.
    await dataClient.from('settings').upsert([{
      key: 'store',
      value_json: {
        store_name: DEFAULT_STORE_SETTINGS.store_name,
        contact_email: DEFAULT_STORE_SETTINGS.contact_email,
        currency: DEFAULT_STORE_SETTINGS.currency,
        free_shipping_threshold: DEFAULT_STORE_SETTINGS.free_shipping_threshold,
        iban: DEFAULT_STORE_SETTINGS.iban,
        bic: DEFAULT_STORE_SETTINGS.bic,
        bank_name: DEFAULT_STORE_SETTINGS.bank_name,
        account_holder: DEFAULT_STORE_SETTINGS.account_holder,
        vat_number: DEFAULT_STORE_SETTINGS.vat_number,
      },
    }], { onConflict: 'key', ignoreDuplicates: true });

    // Seed brands
    const brandRows = INITIAL_BRANDS.map((b) => ({
      id: b.id,
      name: b.name,
      slug: b.slug,
      logo_url: b.logo_url || '',
      description: b.description || '',
    }));
    await dataClient.from('brands').upsert(brandRows, { onConflict: 'id' });

    seeded = true;
    console.log('[DB] Supabase seeded successfully');
  } catch (err) {
    logSupabaseError('seed', err);
  }
}

// -------------------------------------------------------------
// READ FUNCTIONS (PostgreSQL Supabase + In-Memory Fallback)
// -------------------------------------------------------------

// Columns that actually exist on the `products` table. PostgREST rejects a
// write containing an unknown column, so writes are narrowed to this list
// instead of spreading the full `Product` type (which carries UI-only fields
// such as `specifications` or `variants`).
function productWriteRow(p: Product): Record<string, unknown> {
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description || '',
    short_description: p.short_description || '',
    sku: p.sku || '',
    gtin: p.gtin || '',
    mpn: p.mpn || '',
    google_product_category: p.google_product_category || '',
    condition: p.condition || 'new',
    brand_id: p.brand_id ?? null,
    brand_name: p.brand_name || '',
    category_id: p.category_id ?? null,
    category_name: p.category_name || '',
    price: p.price,
    compare_at_price: p.compare_at_price ?? null,
    cost_price: p.cost_price ?? null,
    stock: p.stock,
    low_stock_threshold: p.low_stock_threshold,
    status: p.status,
    featured: p.featured,
    best_seller: p.best_seller,
    new_arrival: p.new_arrival,
    on_sale: p.on_sale,
    weight_kg: p.weight_kg,
    images: p.images && p.images.length > 0 ? p.images : [SVG_PLACEHOLDER],
    updated_at: p.updated_at,
  };
}

function mapProductRow(row: Record<string, unknown>): Product {
  return {
    ...(row as unknown as Product),
    category_name: resolveCategoryName(
      row.category_id as string | undefined,
      row.category_name as string | undefined
    ),
    images: Array.isArray(row.images) ? (row.images as string[]) : [],
    low_stock_threshold: Number(row.low_stock_threshold) || 5,
    weight_kg: Number(row.weight_kg) || 0,
    rating: Number(row.rating) || 0,
    review_count: Number(row.review_count) || 0,
    price: Number(row.price) || 0,
    stock: Number(row.stock) || 0,
    featured: Boolean(row.featured),
    best_seller: Boolean(row.best_seller),
    new_arrival: Boolean(row.new_arrival),
    on_sale: Boolean(row.on_sale),
  };
}

/**
 * Refresh the product cache from Supabase.
 *
 * The admin edits used to live only in the in-memory store: `getProducts`
 * never queried the database, so every reload restored `initial-data.ts` and
 * an admin edit looked reverted. The database is now the source of truth and
 * memory only fills the gaps (products that were never seeded, e.g. the
 * e-bike import), so edits survive a cold start.
 */
async function refreshProductsFromDb(): Promise<void> {
  const dataClient = getDataClient();
  if (!dataClient) return;
  try {
    const { data, error } = await withTimeout(
      dataClient.from('products').select('*').limit(1000),
      2000
    );
    if (error) {
      logSupabaseError('products.select', error);
      return;
    }
    if (!data || data.length === 0) return;

    const merged = new Map<string, Product>();
    for (const row of data) {
      const product = mapProductRow(row as Record<string, unknown>);
      merged.set(product.id, product);
    }
    // Keep products that only exist in memory (not seeded yet).
    for (const product of memoryProducts) {
      if (!merged.has(product.id)) merged.set(product.id, product);
    }
    memoryProducts = Array.from(merged.values());
  } catch (err) {
    logSupabaseError('products.select', err);
  }
}

async function refreshProductFromDb(idOrSlug: string): Promise<Product | null> {
  const dataClient = getDataClient();
  if (!dataClient) return null;
  try {
    const safe = idOrSlug.replace(/[,()%*]/g, '');
    const { data, error } = await withTimeout(
      dataClient
        .from('products')
        .select('*')
        .or(`id.eq.${safe},slug.eq.${safe}`)
        .limit(1),
      2000
    );
    if (error || !data || data.length === 0) return null;
    const product = mapProductRow(data[0] as Record<string, unknown>);
    const index = memoryProducts.findIndex((p) => p.id === product.id);
    if (index !== -1) memoryProducts[index] = product;
    else memoryProducts.unshift(product);
    return product;
  } catch (err) {
    logSupabaseError('products.select.one', err);
    return null;
  }
}

export async function getProducts(filters?: {
  categorySlug?: string;
  brandSlug?: string;
  featured?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
  onSale?: boolean;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  /** Admin views need draft/archived products too; the storefront never shows them. */
  includeInactive?: boolean;
}): Promise<Product[]> {
  // Database first, memory fallback. `ensureSeeded` guarantees the table is
  // populated before the cache refresh on a fresh project.
  await ensureSeeded();
  await refreshProductsFromDb();
  let result = filters?.includeInactive ? [...memoryProducts] : memoryProducts.filter(isListedProduct);
  if (!filters) return result;

  if (filters.categorySlug) {
    const cat = memoryCategories.find(
      (c) => c.slug === filters.categorySlug || c.id === filters.categorySlug || c.id === `cat-${filters.categorySlug}`
    );

    if (cat) {
      result = result.filter((p) => isProductInCategory(p, cat));
    } else {
      const slug = (filters.categorySlug || '').toLowerCase();
      result = result.filter(
        (p) =>
          (p.category_id || '').toLowerCase().includes(slug) ||
          (p.category_name || '').toLowerCase().includes(slug)
      );
    }
  }

  if (filters.brandSlug) {
    const slug = filters.brandSlug.toLowerCase();
    result = result.filter(
      (p) =>
        (p.brand_name || '').toLowerCase().includes(slug) ||
        (p.brand_id || '').toLowerCase().includes(slug)
    );
  }

  if (filters.featured) result = result.filter((p) => p.featured);
  if (filters.bestSeller) result = result.filter((p) => p.best_seller);
  if (filters.newArrival) result = result.filter((p) => p.new_arrival);
  if (filters.onSale) result = result.filter((p) => p.on_sale);

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q) ||
        (p.sku || '').toLowerCase().includes(q) ||
        (p.brand_name || '').toLowerCase().includes(q) ||
        (p.category_name || '').toLowerCase().includes(q)
    );
  }

  if (filters.minPrice !== undefined) result = result.filter((p) => p.price >= filters.minPrice!);
  if (filters.maxPrice !== undefined) result = result.filter((p) => p.price <= filters.maxPrice!);

  if (filters.sort === 'price-asc') result.sort((a, b) => a.price - b.price);
  else if (filters.sort === 'price-desc') result.sort((a, b) => b.price - a.price);
  else if (filters.sort === 'rating') result.sort((a, b) => b.rating - a.rating);
  else if (filters.sort === 'newest')
    result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  else if (!filters.categorySlug) {
    // Interleave randomize products across categories for a diverse mixed catalog view
    const categoryMap = new Map<string, Product[]>();
    for (const p of result) {
      const catKey = (p.category_id || p.category_name || 'general').toLowerCase().trim();
      if (!categoryMap.has(catKey)) {
        categoryMap.set(catKey, []);
      }
      categoryMap.get(catKey)!.push(p);
    }

    const pools = Array.from(categoryMap.values());
    let maxLen = 0;
    for (const pool of pools) {
      if (pool.length > maxLen) maxLen = pool.length;
    }

    const interleaved: Product[] = [];
    for (let i = 0; i < maxLen; i++) {
      for (const pool of pools) {
        if (i < pool.length) {
          interleaved.push(pool[i]);
        }
      }
    }
    result = interleaved;
  }

  return result;
}

// Out-of-stock products stay listed (with their badge); drafts and archived ones don't.
function isListedProduct(p: Product): boolean {
  return p.status !== 'draft' && p.status !== 'archived';
}

export async function getProductBySlug(
  slug: string,
  options?: { includeInactive?: boolean }
): Promise<Product | null> {
  const fromDb = await refreshProductFromDb(slug);
  const product =
    fromDb ?? memoryProducts.find((p) => p.slug === slug || p.id === slug) ?? null;
  if (product && !options?.includeInactive && !isListedProduct(product)) return null;
  return product;
}

export async function getCategories(): Promise<Category[]> {
  await ensureSeeded();
  const dataClient = getDataClient();
  if (dataClient) {
    try {
      const { data, error } = await withTimeout(
        dataClient.from('categories').select('*').order('sort_order', { ascending: true }),
        2000
      );
      if (!error && data && data.length > 0) {
        memoryCategories = data.map((c: Record<string, unknown>) => ({
          id: c.id as string,
          name: c.name as string,
          slug: c.slug as string,
          description: (c.description as string) || '',
          image_url: (c.image_url as string) || SVG_PLACEHOLDER,
          active: c.active !== false,
          sort_order: (c.sort_order as number) || 0,
        }));
        return [...memoryCategories];
      }
    } catch (err) {
      logSupabaseError('categories.select', err);
    }
  }
  return [...memoryCategories];
}

export function isProductInCategory(p: Product, cat: Category): boolean {
  const cid = (cat.id || '').toLowerCase().trim();
  const cslug = (cat.slug || '').toLowerCase().trim();
  const cname = (cat.name || '').toLowerCase().trim();

  const p_cid = (p.category_id || '').toLowerCase().trim();
  const p_cname = (p.category_name || '').toLowerCase().trim();

  if (p_cid && (p_cid === cid || p_cid === cslug || p_cid === `cat-${cslug}` || cid === `cat-${p_cid}`)) {
    return true;
  }

  if (p_cname) {
    if (p_cname === cname || p_cname === cslug) return true;
    if (cname && p_cname.length >= 4 && cname.includes(p_cname)) return true;
    if (cname && cname.length >= 4 && p_cname.includes(cname)) return true;
  }

  return false;
}

export function filterNonEmptyCategories(categories: Category[], products?: Product[]): Category[] {
  if (!categories || categories.length === 0) return [];
  const prods = (products && products.length > 0) ? products : memoryProducts;
  const filtered = categories.filter((cat) => prods.some((p) => isProductInCategory(p, cat)));
  return filtered.length > 0 ? filtered : categories;
}

export async function getBrands(): Promise<Brand[]> {
  return [...memoryBrands];
}

export async function getBanners(position?: string): Promise<Banner[]> {
  if (position) {
    return memoryBanners.filter((b) => b.position === position && b.active);
  }
  return memoryBanners.filter((b) => b.active);
}

export async function getReviewsForProduct(productId: string): Promise<Review[]> {
  return memoryReviews.filter((r) => r.product_id === productId && r.status === 'approved');
}

export const getReviewsByProduct = getReviewsForProduct;

export async function getAllReviews(): Promise<Review[]> {
  return [...memoryReviews];
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  return [...memoryBlogPosts];
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  return memoryBlogPosts.find((p) => p.slug === slug || p.id === slug) || null;
}

export async function createBlogPost(post: Partial<BlogPost>): Promise<BlogPost> {
  const newPost: BlogPost = {
    id: post.id || `post-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    title: post.title || 'Neuer Blog-Beitrag',
    slug: post.slug || `post-${Date.now()}`,
    excerpt: post.excerpt || '',
    content: post.content || '',
    cover_image: post.cover_image || SVG_PLACEHOLDER,
    author_name: post.author_name || 'GudPreiss Redaktion',
    category: post.category || 'Technologie',
    tags: post.tags || ['Tech', 'News'],
    status: post.status || 'published',
    published_at: post.published_at || new Date().toISOString(),
    seo_title: post.seo_title || post.title,
    seo_description: post.seo_description || post.excerpt,
    keywords: post.keywords || [],
    seo_score: post.seo_score || 85,
    read_time_minutes: post.read_time_minutes || 5,
    featured: post.featured || false,
    views_count: 0,
  };
  memoryBlogPosts.unshift(newPost);

  const dataClient = getDataClient();
  if (dataClient) {
    try {
      await dataClient.from('blog_posts').insert([{
        id: newPost.id,
        title: newPost.title,
        slug: newPost.slug,
        excerpt: newPost.excerpt,
        content: newPost.content,
        cover_image: newPost.cover_image,
        author: newPost.author_name,
        category: newPost.category,
        tags: newPost.tags,
        published_at: newPost.published_at,
        read_time: `${newPost.read_time_minutes} min`,
      }]);
    } catch (err) {
      logSupabaseError('blog_posts.insert', err);
    }
  }

  triggerRevalidation(['/blog', `/blog/${newPost.slug}`, '/admin/blog']);
  return newPost;
}

export async function updateBlogPost(id: string, updates: Partial<BlogPost>): Promise<BlogPost | null> {
  const index = memoryBlogPosts.findIndex((p) => p.id === id || p.slug === id);
  if (index === -1) return null;

  memoryBlogPosts[index] = {
    ...memoryBlogPosts[index],
    ...updates,
  };
  return memoryBlogPosts[index];
}

export async function deleteBlogPost(id: string): Promise<boolean> {
  const index = memoryBlogPosts.findIndex((p) => p.id === id);
  if (index === -1) return false;
  memoryBlogPosts.splice(index, 1);
  return true;
}

// In-Memory Storage for Editable Legal Pages
export const memoryLegalPages: Record<string, LegalPage> = {
  impressum: {
    slug: 'impressum',
    title: 'Impressum',
    subtitle: 'Offizielle Angaben gemäß § 5 TMG zum Betreiber der Plattform GudPreiss.',
    content: `## Angaben gemäß § 5 TMG
GudPreiss E-Commerce Deutschland
Friedrichstraße 123
10117 Berlin, Deutschland

### Kontakt & Kundenservice
Telefon: +49 15731294173
E-Mail: kontakt@gudpreiss.de
Website: https://gudpreiss.de

### Umsatzsteuer-ID & Registrierung
Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz: DE 358 921 476
Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV: GudPreiss Redaktion, Berlin

### Verbraucherstreitbeilegung
Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: https://ec.europa.eu/consumers/odr/
Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.`,
    last_updated: new Date().toISOString(),
  },
  privacy: {
    slug: 'privacy',
    title: 'Datenschutzerklärung',
    subtitle: 'Transparente Informationen über die Erhebung und Verarbeitung Ihrer personenbezogenen Daten gemäß DSGVO.',
    content: `## 1. Datenschutz auf einen Blick
Der Schutz Ihrer persönlichen Daten ist für GudPreiss von höchster Priorität. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.

## 2. Verantwortliche Stelle
GudPreiss E-Commerce Deutschland
Friedrichstraße 123, 10117 Berlin, Deutschland
E-Mail: kontakt@gudpreiss.de
Telefon: +49 15731294173

## 3. Datenerfassung bei Bestellungen & Vorkasse
Bei der Abwicklung einer Bestellung erheben wir Vorname, Nachname, Lieferadresse, Rechnungsadresse, E-Mail-Adresse und Telefonnummer.
Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung).

## 4. Ihre Rechte gemäß DSGVO (Art. 15-21)
Sie haben jederzeit das Recht auf kostenlose Auskunft über Ihre gespeicherten personenbezogenen Daten sowie ein Recht auf Berichtigung, Sperrung oder Löschung. Wenden Sie sich hierzu jederzeit an kontakt@gudpreiss.de.`,
    last_updated: new Date().toISOString(),
  },
  terms: {
    slug: 'terms',
    title: 'AGB & Nutzungsbedingungen',
    subtitle: 'Allgemeine Geschäftsbedingungen für Verkäufe über den GudPreiss Online-Shop.',
    content: `## § 1 Geltungsbereich & Anbieter
Diese Allgemeinen Geschäftsbedingungen gelten für alle Bestellungen über den Online-Shop von GudPreiss (USt-IdNr.: DE 358 921 476).

## § 2 Vertragsschluss & Produkte
Die Darstellung der Produkte im Online-Shop stellt ein unverbindliches Angebot dar. Der Kaufvertrag kommt durch das Absenden der Bestellung und der Überweisung des Rechnungsbetrages zustande.

## § 3 Preise, Versandkosten & Lieferbedingungen
Alle angegebenen Preise enthalten die gesetzliche deutsche Mehrwertsteuer (19% MwSt.).
Lieferung kostenlos ab 500 € Bestellwert (unter 500 € fällt eine Versandkostenpauschale von 49 € an).
Der Versand erfolgt per versichertem Paket- oder Speditionsversand innerhalb Deutschlands und der EU.

## § 4 Eigentumsvorbehalt
Die gelieferte Ware bleibt bis zur vollständigen Bezahlung Eigentum von GudPreiss.`,
    last_updated: new Date().toISOString(),
  },
  'return-policy': {
    slug: 'return-policy',
    title: 'Widerrufsbelehrung & Rückgabe',
    subtitle: 'Informationen zum gesetzlichen 14-Tage Widerrufsrecht für Verbraucher.',
    content: `## Widerrufsrecht
Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag, an dem Sie oder ein von Ihnen benannter Dritter die Ware in Besitz genommen haben.

Um Ihr Widerrufsrecht auszuüben, müssen Sie uns (GudPreiss, Friedrichstraße 123, 10117 Berlin, Deutschland, E-Mail: kontakt@gudpreiss.de, Telefon: +49 15731294173) mittels einer eindeutigen Erklärung über Ihren Entschluss informieren.

## Folgen des Widerrufs
Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben, unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über Ihren Widerruf bei uns eingegangen ist.

## Muster-Widerrufsformular
An: GudPreiss, Friedrichstraße 123, 10117 Berlin, Deutschland (E-Mail: kontakt@gudpreiss.de)
Hiermit widerrufe(n) ich/wir den von mir/uns abgeschlossenen Vertrag über den Kauf der folgenden Waren:
Bestellnummer: ________________
Bestellt am / Erhalten am: ________________
Name des Verbrauchers: ________________
Anschrift des Verbrauchers: ________________`,
    last_updated: new Date().toISOString(),
  },
};

export async function getLegalPage(slug: string): Promise<LegalPage | null> {
  return memoryLegalPages[slug] || null;
}

export async function updateLegalPage(slug: string, data: Partial<LegalPage>): Promise<LegalPage | null> {
  if (!memoryLegalPages[slug]) {
    memoryLegalPages[slug] = {
      slug: slug as any,
      title: data.title || 'Rechtliche Seite',
      subtitle: data.subtitle || '',
      content: data.content || '',
      last_updated: new Date().toISOString(),
    };
  } else {
    memoryLegalPages[slug] = {
      ...memoryLegalPages[slug],
      ...data,
      last_updated: new Date().toISOString(),
    };
  }
  return memoryLegalPages[slug];
}

export async function getOrders(): Promise<Order[]> {
  let dbOrders: Order[] = [];
  const dataClient = getDataClient();
  if (dataClient) {
    try {
      const { data, error } = await dataClient.from('orders').select('*').order('created_at', { ascending: false });
      if (!error && data && data.length > 0) {
        dbOrders = (data as any[]).map((o) => ({
          ...o,
          shipping_address: o.shipping_address || o.shipping_address_json || {},
          billing_address: o.billing_address || o.billing_address_json || o.shipping_address || o.shipping_address_json || {},
          shipping_fee: Number(o.shipping_fee ?? o.shipping_cost ?? 0),
          total_amount: Number(o.total_amount ?? 0),
          subtotal: Number(o.subtotal ?? 0),
          discount_amount: Number(o.discount_amount ?? 0),
          tax_amount: Number(o.tax_amount ?? 0),
          items: Array.isArray(o.items) ? o.items : [],
        })) as Order[];
      }
    } catch (err) {
      logSupabaseError('orders.select', err);
    }
  }

  // Combine DB orders (prioritized first) with any in-memory orders
  const seenIds = new Set<string>();
  const combined: Order[] = [];

  for (const o of dbOrders) {
    const key = o.id || o.order_number;
    if (key && !seenIds.has(key)) {
      seenIds.add(key);
      if (o.order_number) seenIds.add(o.order_number);
      if (o.id) seenIds.add(o.id);
      combined.push(o);
    }
  }

  for (const o of memoryOrders) {
    const key = o.id || o.order_number;
    if (key && !seenIds.has(key)) {
      seenIds.add(key);
      if (o.order_number) seenIds.add(o.order_number);
      if (o.id) seenIds.add(o.id);
      combined.push(o);
    }
  }

  return combined;
}

export async function getOrderById(id: string): Promise<Order | null> {
  // The id is interpolated into a PostgREST `or` filter: reject anything that
  // isn't a plain order number / UUID so callers can't inject extra filters.
  if (!/^[A-Za-z0-9-]{1,64}$/.test(id)) return null;
  const dataClient = getDataClient();
  if (dataClient) {
    try {
      const { data, error } = await dataClient
        .from('orders')
        .select('*')
        .or(`id.eq.${id},order_number.eq.${id}`)
        .single();
      if (!error && data) {
        return {
          ...data,
          shipping_address: data.shipping_address || data.shipping_address_json || {},
          billing_address: data.billing_address || data.billing_address_json || data.shipping_address || {},
          total_amount: Number(data.total_amount ?? 0),
          subtotal: Number(data.subtotal ?? 0),
          discount_amount: Number(data.discount_amount ?? 0),
          tax_amount: Number(data.tax_amount ?? 0),
          shipping_fee: Number(data.shipping_fee ?? data.shipping_cost ?? 0),
          items: Array.isArray(data.items) ? data.items : [],
        } as Order;
      }
    } catch (err) {
      logSupabaseError('orders.select', err);
    }
  }
  return memoryOrders.find((o) => o.id === id || o.order_number === id) || null;
}

export async function getCouponByCode(code: string): Promise<Coupon | null> {
  const cleanCode = code.trim().toUpperCase();
  const dataClient = getDataClient();
  if (dataClient) {
    try {
      const { data, error } = await dataClient
        .from('coupons')
        .select('*')
        .eq('code', cleanCode)
        .eq('active', true)
        .single();
      if (!error && data) return data as Coupon;
    } catch (err) {
      logSupabaseError('coupons.select', err);
    }
  }
  return memoryCoupons.find((c) => c.code.toUpperCase() === cleanCode && c.active) || null;
}

// Mailer credentials must never live in the `store` settings row: the
// `settings` table is publicly readable (RLS) and the row is sent to the
// storefront. They are stored under their own key, read with the service role.
const SECRET_SETTINGS_KEY = 'store_secrets';
const SECRET_SETTING_FIELDS = [
  'smtp_host',
  'smtp_port',
  'smtp_user',
  'smtp_password',
  'smtp_encryption',
  'smtp_secure',
  'resend_api_key',
] as const satisfies readonly (keyof StoreSettings)[];

// True once the secrets row has been queried successfully (present or absent).
let secretsLoaded = false;

export function stripSecretSettings(settings: StoreSettings): StoreSettings {
  const publicSettings = { ...settings };
  for (const field of SECRET_SETTING_FIELDS) delete publicSettings[field];
  return publicSettings;
}

function pickSecretSettings(settings: Partial<StoreSettings>): Partial<StoreSettings> {
  const secrets: Record<string, unknown> = {};
  for (const field of SECRET_SETTING_FIELDS) {
    if (settings[field] !== undefined) secrets[field] = settings[field];
  }
  return secrets as Partial<StoreSettings>;
}

/**
 * Read an arbitrary JSON value from the `settings` table.
 * Unknown or unreadable keys return the given fallback instead of throwing.
 */
export async function getSettingsValue<T>(key: string, fallback: T): Promise<T> {
  const client = getDataClient();
  if (!client) return fallback;
  try {
    const { data, error } = await withTimeout(
      client.from('settings').select('value_json').eq('key', key).maybeSingle(),
      2000
    );
    if (error || data?.value_json == null) return fallback;
    return data.value_json as T;
  } catch (err) {
    logSupabaseError(`settings.${key}.select`, err);
    return fallback;
  }
}

/**
 * Persist an arbitrary JSON value in the `settings` table.
 * Requires the service role key: the table is publicly readable but only
 * writable by the service role (see migration-secure-rls.sql).
 */
export async function setSettingsValue<T>(key: string, value: T): Promise<void> {
  const client = getAdminClient();
  if (!client) {
    throw new Error('SUPABASE_SERVICE_ROLE_REQUIRED');
  }
  const { error } = await client.from('settings').upsert(
    [{ key, value_json: value as unknown as Record<string, unknown>, updated_at: new Date().toISOString() }],
    { onConflict: 'key' }
  );
  if (error) throw new Error(error.message);
}

export async function getStoreSettings(): Promise<StoreSettings> {
  await ensureSeeded();
  const dataClient = getDataClient();
  if (dataClient) {
    try {
      const { data, error } = await withTimeout(
        dataClient.from('settings').select('value_json').eq('key', 'store').single(),
        2000
      );
      if (!error && data?.value_json) {
        memorySettings = { ...memorySettings, ...data.value_json };

        const adminClient = getAdminClient();
        if (adminClient) {
          try {
            const { data: secretRow, error: secretError } = await withTimeout(
              adminClient.from('settings').select('value_json').eq('key', SECRET_SETTINGS_KEY).maybeSingle(),
              2000
            );
            if (!secretError) {
              secretsLoaded = true;
              if (secretRow?.value_json) memorySettings = { ...memorySettings, ...secretRow.value_json };
            }
          } catch (err) {
            logSupabaseError('settings.secrets.select', err);
          }
        }
        return memorySettings;
      }
    } catch (err) {
      logSupabaseError('settings.select', err);
    }
  }
  return {
    ...memorySettings,
    logo_url: memorySettings.logo_url || '/logo.png',
    logo_dark_url: memorySettings.logo_dark_url || '/logo-dark.png',
    logo_mobile_url: memorySettings.logo_mobile_url || '/logo-mobile.png',
    favicon_url: memorySettings.favicon_url || '/favicon.ico',
    apple_touch_icon_url: memorySettings.apple_touch_icon_url || '/apple-touch-icon.png',
    primary_color: memorySettings.primary_color || '#065f46',
    secondary_color: memorySettings.secondary_color || '#0284c7',
  };
}

export async function updateStoreSettings(settingsData: Partial<StoreSettings>): Promise<StoreSettings> {
  // Refresh first so a cold server instance doesn't overwrite stored values with defaults.
  await getStoreSettings();

  memorySettings = {
    ...memorySettings,
    ...settingsData,
  };

  // Persist credentials to the service-role-only row. The public row is only
  // stripped once they are safely stored, so legacy values are never lost.
  const secrets = pickSecretSettings(memorySettings);
  let secretsPersisted = Object.keys(secrets).length === 0;
  const adminClient = getAdminClient();
  const touchesSecrets = Object.keys(pickSecretSettings(settingsData)).length > 0;
  if (adminClient && !secretsPersisted && (secretsLoaded || touchesSecrets)) {
    try {
      const { error } = await adminClient.from('settings').upsert([{
        key: SECRET_SETTINGS_KEY,
        value_json: secrets,
        updated_at: new Date().toISOString(),
      }], { onConflict: 'key' });
      secretsPersisted = !error;
      if (error) logSupabaseError('settings.secrets.upsert', error);
    } catch (err) {
      logSupabaseError('settings.secrets.upsert', err);
    }
  }

  // `settings` only has a SELECT policy (see migration-secure-rls.sql), so the
  // write MUST reach the service-role client. With the anon client PostgREST
  // rejects it with 42501 — and since Supabase returns `{ error }` instead of
  // throwing, that failure used to be discarded entirely: the in-memory value
  // looked saved while nothing hit the database, so an admin-set IBAN silently
  // reverted to DEFAULT_STORE_SETTINGS.iban on the next cold start.
  const dataClient = getDataClient();
  if (dataClient) {
    const writeClient = getAdminClient();
    try {
      const { error: storeError } = await (writeClient ?? dataClient)
        .from('settings')
        .upsert(
          [
            {
              key: 'store',
              value_json: secretsPersisted ? stripSecretSettings(memorySettings) : memorySettings,
              updated_at: new Date().toISOString(),
            },
          ],
          { onConflict: 'key' }
        );

      if (storeError) {
        const hint = writeClient
          ? ''
          : ' (no SUPABASE_SERVICE_ROLE_KEY — the anon key is blocked by the read-only RLS policy on `settings`)';
        logSupabaseError('settings.upsert', storeError);
        throw new Error(`Failed to persist store settings${hint}: ${storeError.message}`);
      }
    } catch (err) {
      logSupabaseError('settings.upsert', err);
      throw err;
    }
  }
  // No Supabase configured at all: keep the intentional in-memory fallback.

  await triggerRevalidation(['/', '/shop', '/sitemap.xml']);
  return memorySettings;
}

// -------------------------------------------------------------
// MUTATION FUNCTIONS (PostgreSQL Supabase + Memory + Revalidation)
// -------------------------------------------------------------

export async function createProduct(productData: Partial<Product>): Promise<Product> {
  const newId = productData.id || `p-${Date.now()}`;
  const newProduct: Product = {
    id: newId,
    name: productData.name || 'New Tech Product',
    slug: productData.slug || `product-${Date.now()}`,
    description: productData.description || 'High-performance technology product.',
    short_description: productData.short_description || '',
    sku: productData.sku || `SKU-${Date.now()}`,
    gtin: productData.gtin || '',
    mpn: productData.mpn || '',
    google_product_category: productData.google_product_category || 'Electronics',
    condition: productData.condition || 'new',
    brand_id: productData.brand_id,
    brand_name: productData.brand_name || 'GudPreiss',
    category_id: productData.category_id,
    category_name: productData.category_name || 'Smartphones',
    price: Number(productData.price) || 99,
    compare_at_price: productData.compare_at_price ? Number(productData.compare_at_price) : null,
    cost_price: productData.cost_price ? Number(productData.cost_price) : null,
    stock: Number(productData.stock) || 10,
    low_stock_threshold: Number(productData.low_stock_threshold) || 5,
    status: productData.status || 'active',
    featured: Boolean(productData.featured),
    best_seller: Boolean(productData.best_seller),
    new_arrival: Boolean(productData.new_arrival),
    on_sale: Boolean(productData.on_sale),
    weight_kg: Number(productData.weight_kg) || 0.5,
    rating: 5.0,
    review_count: 0,
    images:
      productData.images && productData.images.length > 0
        ? productData.images
        : [SVG_PLACEHOLDER],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  // 1. Supabase Persistence — the write MUST reach the service-role client.
  // `products` only has a public SELECT policy (see migration-secure-rls.sql),
  // so an anon insert is rejected with 42501 and PostgREST reports it as
  // `{ error }` instead of throwing.
  const dataClient = getDataClient();
  if (dataClient) {
    const writeClient = getAdminClient();
    const { error } = await (writeClient ?? dataClient)
      .from('products')
      .upsert([productWriteRow(newProduct)], { onConflict: 'id' });
    if (error) {
      const hint = writeClient
        ? ''
        : ' (no SUPABASE_SERVICE_ROLE_KEY — the anon key is blocked by the read-only RLS policy on `products`)';
      logSupabaseError('products.insert', error);
      throw new Error(`Failed to persist product ${newProduct.id}${hint}: ${error.message}`);
    }
  }

  // 2. Memory Sync
  memoryProducts.unshift(newProduct);

  // 3. Cache Revalidation
  await triggerRevalidation(['/', '/shop', `/shop/${newProduct.slug}`, '/sitemap.xml']);

  return newProduct;
}

export async function updateProduct(id: string, productData: Partial<Product>): Promise<Product | null> {
  // Pull the latest row first so a partial edit never clobbers fields that
  // changed after this server instance cached the product.
  await refreshProductFromDb(id);

  const index = memoryProducts.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const merged: Product = {
    ...memoryProducts[index],
    ...productData,
    // Never let the form blank a required column.
    name: productData.name ?? memoryProducts[index].name,
    slug: productData.slug ?? memoryProducts[index].slug,
    updated_at: new Date().toISOString(),
  };

  const dataClient = getDataClient();
  if (dataClient) {
    const writeClient = getAdminClient();
    const { error } = await (writeClient ?? dataClient)
      .from('products')
      .upsert([productWriteRow(merged)], { onConflict: 'id' });
    if (error) {
      const hint = writeClient
        ? ''
        : ' (no SUPABASE_SERVICE_ROLE_KEY — the anon key is blocked by the read-only RLS policy on `products`)';
      logSupabaseError('products.update', error);
      throw new Error(`Failed to persist product ${id}${hint}: ${error.message}`);
    }
  }

  memoryProducts[index] = merged;

  await triggerRevalidation(['/', '/shop', `/shop/${merged.slug || id}`, '/sitemap.xml']);
  return merged;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const dataClient = getDataClient();
  if (dataClient) {
    const writeClient = getAdminClient();
    const { error } = await (writeClient ?? dataClient).from('products').delete().eq('id', id);
    if (error) {
      const hint = writeClient
        ? ''
        : ' (no SUPABASE_SERVICE_ROLE_KEY — the anon key is blocked by the read-only RLS policy on `products`)';
      logSupabaseError('products.delete', error);
      throw new Error(`Failed to delete product ${id}${hint}: ${error.message}`);
    }
  }

  const initialLen = memoryProducts.length;
  memoryProducts = memoryProducts.filter((p) => p.id !== id);

  await triggerRevalidation(['/', '/shop', '/sitemap.xml']);
  return memoryProducts.length < initialLen;
}

// Order numbers are drawn at random from a pool of 9000 values. Without an
// explicit collision check the birthday paradox makes a duplicate likely as the
// order book grows (~42% past 100 orders). A duplicate order_number makes
// getOrderById return someone else's order and makes hasEmailBeenSent suppress
// the confirmation email, so the draw is retried until it is free.
const ORDER_NUMBER_MAX_ATTEMPTS = 12;

function drawOrderNumber(): string {
  return `GP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
}

async function isOrderNumberTaken(
  dataClient: ReturnType<typeof getDataClient>,
  orderNumber: string
): Promise<boolean> {
  if (memoryOrders.some((o) => o.order_number === orderNumber)) return true;
  if (!dataClient) return false;
  try {
    const { data, error } = await dataClient
      .from('orders')
      .select('id')
      .eq('order_number', orderNumber)
      .limit(1);
    if (error) {
      logSupabaseError('orders.order_number_check', error);
      return false;
    }
    return Array.isArray(data) && data.length > 0;
  } catch (err) {
    logSupabaseError('orders.order_number_check', err);
    return false;
  }
}

async function reserveOrderNumber(
  dataClient: ReturnType<typeof getDataClient>
): Promise<string> {
  let candidate = drawOrderNumber();
  for (let attempt = 1; attempt < ORDER_NUMBER_MAX_ATTEMPTS; attempt++) {
    if (!(await isOrderNumberTaken(dataClient, candidate))) return candidate;
    candidate = drawOrderNumber();
  }
  // Exhausted the pool: widen it with crypto-derived entropy rather than risk a
  // duplicate. Math.random is deliberately avoided here — if it were stuck on one
  // value it would redraw the very same candidate that just failed.
  let wide: string;
  do {
    const entropy =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : String(Date.now()) + String(performance.now());
    const digits = parseInt(entropy.replace(/\D/g, '') || '0', 10) || 1;
    wide = `GP-${new Date().getFullYear()}-${1000 + (digits % 90000)}`;
  } while (await isOrderNumberTaken(dataClient, wide));

  return wide;
}

export async function createOrder(orderPayload: Partial<Order>): Promise<Order> {
  const dataClient = getDataClient();
  const orderNumber = await reserveOrderNumber(dataClient);
  const orderId =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
          const r = (Math.random() * 16) | 0,
            v = c === 'x' ? r : (r & 0x3) | 0x8;
          return v.toString(16);
        });

  // Refresh store settings from the database so the order snapshot uses the
  // admin-configured payment details, not the in-memory defaults.
  await getStoreSettings();

  const shippingAddr = orderPayload.shipping_address || {
    full_name: '',
    address_line1: '',
    city: '',
    postal_code: '',
    country: 'Deutschland',
    phone: orderPayload.customer_phone || '',
  };
  const billingAddr = orderPayload.billing_address || shippingAddr;

  const newOrder: Order = {
    id: orderId,
    order_number: orderNumber,
    customer_email: orderPayload.customer_email || '',
    customer_phone: orderPayload.customer_phone || shippingAddr.phone || '',
    shipping_address: shippingAddr,
    billing_address: billingAddr,
    items: orderPayload.items || [],
    subtotal: Number(orderPayload.subtotal || 0),
    discount_amount: Number(orderPayload.discount_amount || 0),
    tax_amount: Number(orderPayload.tax_amount || 0),
    shipping_fee: Number(orderPayload.shipping_fee ?? (orderPayload as any).shipping_cost ?? 0),
    total_amount: Number(orderPayload.total_amount || 0),
    payment_method: orderPayload.payment_method || 'bank_transfer',
    payment_status: orderPayload.payment_status || 'paid',
    order_status: orderPayload.order_status || 'processing',
    coupon_code: orderPayload.coupon_code,
    tracking_number: orderPayload.tracking_number || `GP-DE-${Math.floor(10000000 + Math.random() * 90000000)}`,
    bank_transfer_iban: memorySettings.iban || DEFAULT_STORE_SETTINGS.iban,
    bank_transfer_bic: memorySettings.bic || DEFAULT_STORE_SETTINGS.bic,
    bank_transfer_holder: memorySettings.account_holder || DEFAULT_STORE_SETTINGS.account_holder,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  const buildInsertRow = (row: Order) => ({
    id: row.id,
    order_number: row.order_number,
    customer_name: row.shipping_address?.full_name || 'Kunde',
    customer_email: row.customer_email,
    customer_phone: row.customer_phone,
    shipping_address_json: row.shipping_address,
    shipping_address: row.shipping_address,
    billing_address_json: row.billing_address,
    billing_address: row.billing_address,
    items: row.items,
    subtotal: row.subtotal,
    discount_amount: row.discount_amount,
    shipping_cost: row.shipping_fee,
    shipping_fee: row.shipping_fee,
    tax_amount: row.tax_amount,
    total_amount: row.total_amount,
    payment_method: row.payment_method,
    payment_status: row.payment_status,
    order_status: row.order_status,
    coupon_code: row.coupon_code,
    tracking_number: row.tracking_number,
    bank_transfer_iban: row.bank_transfer_iban,
    bank_transfer_bic: row.bank_transfer_bic,
    bank_transfer_holder: row.bank_transfer_holder,
  });

  if (dataClient) {
    // A concurrent request can win the race between the existence check and the
    // insert; a unique index then rejects with 23505 and we redraw once more.
    for (let attempt = 1; attempt <= ORDER_NUMBER_MAX_ATTEMPTS; attempt++) {
      try {
        const { error } = await dataClient
          .from('orders')
          .insert([buildInsertRow(newOrder)])
          .select()
          .single();

        if (!error) break;

        const isUniqueViolation = (error as { code?: string }).code === '23505';
        if (isUniqueViolation && attempt < ORDER_NUMBER_MAX_ATTEMPTS) {
          newOrder.order_number = await reserveOrderNumber(dataClient);
          continue;
        }

        logSupabaseError('orders.insert', error);
        throw error;
      } catch (err) {
        logSupabaseError('orders.insert', err);
        throw err;
      }
    }
  }

  memoryOrders.unshift(newOrder);

  // Decrement inventory stock
  newOrder.items.forEach((item) => {
    const prod = memoryProducts.find((p) => p.id === (item as any).product_id);
    if (prod) {
      prod.stock = Math.max(0, prod.stock - item.quantity);
    }
  });

  await triggerRevalidation(['/admin/orders', '/admin', '/account/orders', '/']);
  return newOrder;
}

export async function updateOrderStatus(orderId: string, status: Order['order_status']): Promise<Order | null> {
  let updatedOrder: Order | null = null;
  const memOrder = memoryOrders.find((o) => o.id === orderId || o.order_number === orderId);
  if (memOrder) {
    memOrder.order_status = status;
    memOrder.updated_at = new Date().toISOString();
    updatedOrder = memOrder;
  }

  const dataClient = getDataClient();
  if (dataClient) {
    try {
      const { data, error } = await dataClient
        .from('orders')
        .update({ order_status: status, updated_at: new Date().toISOString() })
        .or(`id.eq.${orderId},order_number.eq.${orderId}`)
        .select()
        .single();
      if (!error && data) {
        updatedOrder = {
          ...data,
          shipping_address: data.shipping_address || data.shipping_address_json || {},
          billing_address: data.billing_address || data.billing_address_json || data.shipping_address || {},
          total_amount: Number(data.total_amount ?? 0),
          subtotal: Number(data.subtotal ?? 0),
          discount_amount: Number(data.discount_amount ?? 0),
          tax_amount: Number(data.tax_amount ?? 0),
          shipping_fee: Number(data.shipping_fee ?? data.shipping_cost ?? 0),
          items: Array.isArray(data.items) ? data.items : [],
        } as Order;
      }
    } catch (err) {
      logSupabaseError('orders.update', err);
    }
  }

  await triggerRevalidation(['/admin/orders', '/admin', '/account/orders']);
  return updatedOrder;
}

export async function createCoupon(couponData: Partial<Coupon>): Promise<Coupon> {
  const newCoupon: Coupon = {
    id: `coup-${Date.now()}`,
    code: (couponData.code || 'SPECIAL10').toUpperCase(),
    discount_type: couponData.discount_type || 'percentage',
    discount_value: Number(couponData.discount_value) || 10,
    min_order_amount: Number(couponData.min_order_amount) || 0,
    times_used: 0,
    active: true,
    created_at: new Date().toISOString(),
  };

  const dataClient = getDataClient();
  if (dataClient) {
    try {
      await dataClient.from('coupons').insert([newCoupon]);
    } catch (err) {
      logSupabaseError('coupons.insert', err);
    }
  }

  memoryCoupons.unshift(newCoupon);
  return newCoupon;
}

export async function getCoupons(): Promise<Coupon[]> {
  let combined: Coupon[] = [...memoryCoupons];
  const dataClient = getDataClient();
  if (dataClient) {
    try {
      const { data, error } = await dataClient.from('coupons').select('*').order('created_at', { ascending: false });
      if (!error && data && data.length > 0) {
        const dbCoupons = data as Coupon[];
        const existingCodes = new Set(combined.map((c) => c.code.toUpperCase()));
        for (const c of dbCoupons) {
          if (!existingCodes.has(c.code.toUpperCase())) {
            combined.unshift(c);
          }
        }
      }
    } catch (err) {
      logSupabaseError('coupons.select', err);
    }
  }

  // Calculate real usage from real orders in database
  try {
    const orders = await getOrders();
    combined = combined.map((coupon) => {
      const orderCount = orders.filter(
        (o) => o.coupon_code && o.coupon_code.toUpperCase() === coupon.code.toUpperCase()
      ).length;
      return {
        ...coupon,
        times_used: Math.max(coupon.times_used || 0, orderCount),
      };
    });
  } catch (err) {
    console.error('Failed to calculate coupon usage from orders:', err);
  }

  return combined;
}

export async function updateCouponStatus(id: string, active: boolean): Promise<boolean> {
  const index = memoryCoupons.findIndex((c) => c.id === id || c.code === id);
  if (index !== -1) {
    memoryCoupons[index].active = active;
  }
  const dataClient = getDataClient();
  if (dataClient) {
    try {
      await dataClient.from('coupons').update({ active }).or(`id.eq.${id},code.eq.${id}`);
    } catch (err) {
      logSupabaseError('coupons.update', err);
    }
  }
  return true;
}

export async function deleteCoupon(id: string): Promise<boolean> {
  const initialLen = memoryCoupons.length;
  memoryCoupons = memoryCoupons.filter((c) => c.id !== id && c.code !== id);
  const dataClient = getDataClient();
  if (dataClient) {
    try {
      await dataClient.from('coupons').delete().or(`id.eq.${id},code.eq.${id}`);
    } catch (err) {
      logSupabaseError('coupons.delete', err);
    }
  }
  return memoryCoupons.length < initialLen;
}

export async function createCategory(categoryData: Partial<Category>): Promise<Category> {
  const newCat: Category = {
    id: `cat-${Date.now()}`,
    name: categoryData.name || 'New Category',
    slug: categoryData.slug || categoryData.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-') || `category-${Date.now()}`,
    description: categoryData.description || '',
    image_url: categoryData.image_url || SVG_PLACEHOLDER,
    sort_order: memoryCategories.length + 1,
    active: true,
    created_at: new Date().toISOString(),
  };

  const dataClient = getDataClient();
  if (dataClient) {
    try {
      await dataClient.from('categories').insert([
        {
          id: newCat.id,
          name: newCat.name,
          slug: newCat.slug,
          description: newCat.description,
          image: newCat.image_url,
          image_url: newCat.image_url,
        },
      ]);
    } catch (err) {
      logSupabaseError('categories.insert', err);
    }
  }

  memoryCategories.push(newCat);
  await triggerRevalidation(['/', '/shop', '/sitemap.xml']);
  return newCat;
}

export async function updateCategory(id: string, updates: Partial<Category>): Promise<Category | null> {
  const index = memoryCategories.findIndex((c) => c.id === id || c.slug === id);
  const previous = index !== -1 ? memoryCategories[index] : null;

  if (index !== -1) {
    memoryCategories[index] = {
      ...memoryCategories[index],
      ...updates,
    };
  }

  const updated = index !== -1 ? memoryCategories[index] : null;

  // Keep denormalized product references in sync: products store a copy of the
  // category name/id, so a rename in the categories screen must cascade to them
  // or the storefront and admin would show different categories.
  const renamed = Boolean(updates.name || updates.slug);
  const affectedProductIds: string[] = [];
  if (renamed && updated) {
    const matchIds = new Set(
      [id, previous?.id, previous?.slug, updates.name, updates.slug]
        .filter(Boolean)
        .map((v) => String(v).toLowerCase().trim())
    );
    for (const p of memoryProducts) {
      const pCatId = (p.category_id || '').toLowerCase().trim();
      const pCatName = (p.category_name || '').toLowerCase().trim();
      if (matchIds.has(pCatId) || (pCatName && matchIds.has(pCatName))) {
        p.category_id = updated.id;
        p.category_name = updated.name;
        p.updated_at = new Date().toISOString();
        affectedProductIds.push(p.id);
      }
    }
  }

  const dataClient = getDataClient();
  if (dataClient) {
    try {
      await dataClient
        .from('categories')
        .update({
          name: updates.name,
          slug: updates.slug,
          description: updates.description,
          image: updates.image_url,
          image_url: updates.image_url,
        })
        .or(`id.eq.${id},slug.eq.${id}`);

      if (renamed && updated && affectedProductIds.length > 0) {
        try {
          await dataClient
            .from('products')
            .update({ category_id: updated.id, category_name: updated.name })
            .in('id', affectedProductIds);
        } catch (err) {
          logSupabaseError('products.category_cascade', err);
        }
      }
    } catch (err) {
      logSupabaseError('categories.update', err);
    }
  }

  await triggerRevalidation(['/', '/shop', '/sitemap.xml']);
  return updated;
}

export async function deleteCategory(id: string): Promise<boolean> {
  const initialLen = memoryCategories.length;
  memoryCategories = memoryCategories.filter((c) => c.id !== id && c.slug !== id);

  const dataClient = getDataClient();
  if (dataClient) {
    try {
      // Try deleting by id first, then by slug
      const { error } = await dataClient.from('categories').delete().eq('id', id);
      if (error) {
        await dataClient.from('categories').delete().eq('slug', id);
      }
    } catch (err) {
      logSupabaseError('categories.delete', err);
    }
  }

  await triggerRevalidation(['/', '/shop', '/sitemap.xml']);
  return memoryCategories.length < initialLen;
}

export async function updateReviewStatus(reviewId: string, status: 'approved' | 'hidden'): Promise<boolean> {
  const review = memoryReviews.find((r) => r.id === reviewId);
  if (review) {
    review.status = status;
  }
  const dataClient = getDataClient();
  if (dataClient) {
    try {
      await dataClient.from('reviews').update({ status }).eq('id', reviewId);
    } catch (err) {
      logSupabaseError('reviews.update', err);
    }
  }
  return true;
}
