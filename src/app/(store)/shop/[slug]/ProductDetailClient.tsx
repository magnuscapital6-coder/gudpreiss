'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ProductCard } from '@/components/store/product/ProductCard';
import { FormattedDescription } from '@/components/store/product/FormattedDescription';
import { Header } from '@/components/store/layout/Header';
import { Footer } from '@/components/store/layout/Footer';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '@/context/wishlist-context';
import { useTranslation } from '@/context/language-context';
import { trackEcommerceEvent } from '@/lib/tracking/events';
import { isRealProductImage } from '@/lib/image-fallback';
import { NEUTRAL_PRODUCT_SVG } from '@/lib/svg-placeholders';
import {
  conditionTranslationKey,
  resolveProductCondition,
} from '@/lib/product-condition';
import { Product, ProductVariant, Review } from '@/types';
import {
  Star,
  ShoppingBag,
  Heart,
  Truck,
  ShieldCheck,
  RefreshCw,
  Check,
  ChevronRight,
  PackageCheck,
} from 'lucide-react';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
  reviews: Review[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
  reviews,
}: ProductDetailClientProps) {
  const { addToCart, setIsCartOpen } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { t } = useTranslation();

  const realImages = (product.images || []).filter(isRealProductImage);
  const galleryImages = realImages.length > 0 ? realImages : [NEUTRAL_PRODUCT_SVG];

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product.variants && product.variants.length > 0 ? product.variants[0] : null
  );
  const [selectedImage, setSelectedImage] = useState<string>(galleryImages[0]);
  const [quantity, setQuantity] = useState<number>(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');
  const viewedProductRef = useRef<string | null>(null);

  useEffect(() => {
    if (viewedProductRef.current === product.id) return;
    viewedProductRef.current = product.id;
    trackEcommerceEvent('view_item', {
      currency: 'EUR',
      value: product.price,
      items: [
        {
          item_id: product.id,
          item_name: product.name,
          price: product.price,
          quantity: 1,
          item_brand: product.brand_name,
          item_category: product.category_name,
          sku: product.sku,
        },
      ],
    });
  }, [product]);

  const activeMainImage = isRealProductImage(selectedImage) ? selectedImage : galleryImages[0];
  const price = selectedVariant ? selectedVariant.price : product.price;
  const inWishlist = isInWishlist(product.id);

  const condition = resolveProductCondition(product);
  const warrantyLabel =
    condition === 'new' ? t('product.warranty2yr') : t('product.warrantyRefurb');

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariant || undefined);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
    setIsCartOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50 dark:bg-slate-950 transition-colors duration-300">
      <Header />
      <CartDrawer />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 w-full py-8 text-slate-900 dark:text-white">
        {/* Breadcrumb */}
        <div className="text-xs text-slate-500 dark:text-slate-500 mb-6 flex items-center gap-1.5 flex-wrap">
          <Link href="/" className="hover:underline">{t('nav.home')}</Link>
          <ChevronRight className="w-3 h-3 text-slate-500" />
          <Link href="/shop" className="hover:underline">{t('nav.shop')}</Link>
          <ChevronRight className="w-3 h-3 text-slate-500" />
          <span className="text-emerald-800 dark:text-emerald-700 font-semibold truncate max-w-[200px] sm:max-w-none">{product.name}</span>
        </div>

        {/* Main Product Container */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6 lg:p-10 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Gallery Column (6 Cols) */}
            <div className="lg:col-span-6 space-y-4">
              {/* Main Image Showcase */}
              <div className="relative w-full h-80 sm:h-96 md:h-[450px] bg-slate-50/80 dark:bg-slate-950/80 rounded-2xl overflow-hidden border border-slate-200/60 dark:border-slate-800 p-4 group">
                <Image
                  src={activeMainImage}
                  alt={`${product.name} - Offizielles Produktbild & Hauptansicht`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-4 transition-all duration-300 group-hover:scale-105"
                />
              </div>

              {/* Thumbnails Gallery Carousel */}
              {galleryImages.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pt-1 pb-1">
                  {galleryImages.map((img, idx) => {
                    const isActive = activeMainImage === img;
                    const altLabels = ['Hauptansicht', 'Seitenansicht & Profil', 'Rückansicht & Details', 'Zubehör & Lieferumfang'];
                    const altLabel = altLabels[idx % altLabels.length];
                    return (
                      <button
                        key={idx}
                        onClick={() => setSelectedImage(img)}
                        aria-label={`${product.name} ${altLabel}`}
                        className={`relative w-20 h-20 rounded-xl border-2 overflow-hidden bg-slate-50 dark:bg-slate-950 flex-shrink-0 transition-all cursor-pointer p-1.5 ${
                          isActive
                            ? 'border-emerald-600 dark:border-emerald-400 shadow-md ring-2 ring-emerald-500/20 scale-105 bg-white dark:bg-slate-900'
                            : 'border-slate-200 dark:border-slate-800 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <Image
                          src={img}
                          alt={`${product.name} - ${altLabel}`}
                          fill
                          sizes="80px"
                          loading="lazy"
                          className="object-contain p-1"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Product Meta Column (6 Cols) */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-emerald-500/10 text-emerald-800 dark:text-emerald-700 border border-emerald-500/20 text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                    {product.brand_name || 'GudPreiss'}
                  </span>
                  {condition !== 'new' && (
                    <span className="bg-sky-500/10 text-sky-700 dark:text-sky-400 border border-sky-500/20 text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                      {t(conditionTranslationKey(condition))}
                    </span>
                  )}
                  {product.on_sale && (
                    <span className="bg-orange-500/10 text-orange-500 border border-orange-500/20 text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                      {t('product.onSaleTag')}
                    </span>
                  )}
                  <span className="text-xs font-bold text-slate-500 ml-auto">{t('product.sku')}: {product.sku}</span>
                </div>

                <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-tight mb-3">
                  {product.name}
                </h1>

                {/* Rating & Reviews */}
                <div className="flex items-center gap-3 mb-4 text-xs">
                  <div className="flex items-center text-amber-700">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-amber-400' : 'text-slate-600 dark:text-slate-700'}`}
                      />
                    ))}
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white">{product.rating}</span>
                  <span className="text-slate-500">|</span>
                  <span className="text-slate-500 dark:text-slate-500 font-medium">{product.review_count} {t('product.reviewsCount')}</span>
                </div>

                {/* Price Display */}
                <div className="flex items-baseline gap-4 mb-6">
                  <span className="text-3xl font-black text-emerald-800 dark:text-emerald-700">{price.toLocaleString('de-DE')} €</span>
                  {product.compare_at_price && product.compare_at_price > price && (
                    <span className="text-base font-semibold text-slate-500 line-through">
                      {product.compare_at_price.toLocaleString('de-DE')} €
                    </span>
                  )}
                  {product.compare_at_price && product.compare_at_price > price && (
                    <span className="bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 text-xs font-extrabold px-2.5 py-0.5 rounded-full">
                      {t('product.saveAmount')} {(product.compare_at_price - price).toFixed(0)} €
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-600 leading-relaxed mb-6 font-medium">
                  {(product.short_description || product.description)
                    .replace(/<[^>]+>/g, ' ')
                    .replace(/\s+/g, ' ')
                    .replace(/&rsquo;/g, "'")
                    .replace(/&lsquo;/g, "'")
                    .replace(/&quot;/g, '"')
                    .replace(/&amp;/g, '&')
                    .trim()}
                </p>

                {/* Variant Selector */}
                {product.variants && product.variants.length > 0 && (
                  <div className="mb-6">
                    <label className="block text-xs font-bold text-slate-900 dark:text-slate-200 uppercase tracking-wider mb-2">
                      {t('product.chooseVariant')}
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {product.variants.map((v) => (
                        <button
                          key={v.id}
                          onClick={() => setSelectedVariant(v)}
                          className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition ${
                            selectedVariant?.id === v.id
                              ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-900/30'
                              : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-600 border-slate-200 dark:border-slate-800 hover:border-emerald-500'
                          }`}
                        >
                          {v.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Stock Indicator */}
                <div className="flex items-center gap-2 text-xs font-semibold mb-6">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-slate-800 dark:text-slate-200">{product.stock} {t('product.unitsAvailable')}</span>
                </div>
              </div>

              {/* Actions & Buttons */}
              <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-800">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex items-center border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden bg-slate-50 dark:bg-slate-950">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-11 h-11 flex items-center justify-center font-bold text-slate-600 dark:text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-800 text-base"
                    >
                      -
                    </button>
                    <span className="w-12 text-center text-sm font-bold text-slate-900 dark:text-white">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-11 h-11 flex items-center justify-center font-bold text-slate-600 dark:text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-800 text-base"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    aria-label={t('product.addToCart')}
                    className={`flex-1 py-3.5 px-6 rounded-2xl text-xs font-extrabold text-white flex items-center justify-center gap-2 shadow-lg transition cursor-pointer ${
                      added
                        ? 'bg-emerald-700 shadow-emerald-900/30'
                        : 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-900/30'
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>{t('product.addedToCart')}</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>{t('product.addToCart')}</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => toggleWishlist(product)}
                    aria-label={inWishlist ? 'Von Wunschliste entfernen' : 'Zur Wunschliste hinzufügen'}
                    className={`p-3.5 rounded-2xl border transition cursor-pointer ${
                      inWishlist
                        ? 'bg-rose-500/10 text-rose-500 border-rose-500/30'
                        : 'bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-500 border-slate-200 dark:border-slate-800 hover:text-rose-500'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${inWishlist ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-500 font-semibold text-center">
                  <div className="flex flex-col items-center gap-1 p-2 bg-slate-50 dark:bg-slate-950/60 rounded-xl border border-slate-100 dark:border-slate-800">
                    <Truck className="w-4 h-4 text-emerald-800 dark:text-emerald-700" />
                    <span>{t('product.freeShipping')}</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2 bg-slate-50 dark:bg-slate-950/60 rounded-xl border border-slate-100 dark:border-slate-800">
                    <ShieldCheck className="w-4 h-4 text-emerald-800 dark:text-emerald-700" />
                    <span>{warrantyLabel}</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2 bg-slate-50 dark:bg-slate-950/60 rounded-xl border border-slate-100 dark:border-slate-800">
                    <RefreshCw className="w-4 h-4 text-emerald-800 dark:text-emerald-700" />
                    <span>{t('product.returns30d')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs (Description, Specs, Reviews) */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6 lg:p-8 mb-12">
          <div className="flex border-b border-slate-200 dark:border-slate-800 gap-8 mb-6 overflow-x-auto no-scrollbar">
            {[
              { id: 'description', label: t('product.tabDescription') },
              { id: 'specs', label: t('product.tabSpecs') },
              { id: 'reviews', label: `${t('product.tabReviews')} (${reviews.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-4 text-sm font-bold border-b-2 transition-all duration-150 whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-emerald-600 dark:border-emerald-400 text-emerald-800 dark:text-emerald-700 font-extrabold'
                    : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className={activeTab === 'description' ? 'block' : 'hidden'}>
            <div className="py-2">
              <FormattedDescription description={product.description} />
            </div>
          </div>

          <div className={activeTab === 'specs' ? 'block' : 'hidden'}>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              <div className="py-2.5 grid grid-cols-3">
                <span className="font-bold text-slate-900 dark:text-white">{t('product.brand')}</span>
                <span className="col-span-2 text-slate-600 dark:text-slate-600">{product.brand_name || 'GudPreiss'}</span>
              </div>
              <div className="py-2.5 grid grid-cols-3">
                <span className="font-bold text-slate-900 dark:text-white">{t('product.category')}</span>
                <span className="col-span-2 text-slate-600 dark:text-slate-600">{product.category_name}</span>
              </div>
              <div className="py-2.5 grid grid-cols-3">
                <span className="font-bold text-slate-900 dark:text-white">{t('product.weight')}</span>
                <span className="col-span-2 text-slate-600 dark:text-slate-600">{product.weight_kg} kg</span>
              </div>
              <div className="py-2.5 grid grid-cols-3">
                <span className="font-bold text-slate-900 dark:text-white">{t('product.condition')}</span>
                <span className="col-span-2 text-slate-600 dark:text-slate-600 flex items-center gap-1.5">
                  <PackageCheck className="w-3.5 h-3.5 text-emerald-700" />
                  {t(conditionTranslationKey(condition))}
                </span>
              </div>
              <div className="py-2.5 grid grid-cols-3">
                <span className="font-bold text-slate-900 dark:text-white">{t('product.warranty')}</span>
                <span className="col-span-2 text-slate-600 dark:text-slate-600">{warrantyLabel}</span>
              </div>
            </div>
          </div>

          <div className={activeTab === 'reviews' ? 'block' : 'hidden'}>
            <div className="space-y-4">
              {reviews.length === 0 ? (
                <p className="text-xs text-slate-500 py-4">{t('product.noReviews')}</p>
              ) : (
                reviews.map((rev) => (
                  <div key={rev.id} className="p-4 bg-slate-50 dark:bg-slate-950/60 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-slate-900 dark:text-white text-xs">{rev.user_name}</h3>
                      <div className="flex items-center text-amber-700">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-700" />
                        ))}
                      </div>
                    </div>
                    <p className="font-bold text-xs text-slate-800 dark:text-slate-200">{rev.title}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-500">{rev.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-6">{t('product.relatedProducts')}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default ProductDetailClient;
