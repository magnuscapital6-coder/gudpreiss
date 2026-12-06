import type { Product } from '@/types';

export type ProductCondition = 'new' | 'refurbished' | 'used';

type ConditionSource = Pick<Product, 'condition' | 'sku'>;

/**
 * Resolve the real condition of a product.
 *
 * The catalogue uses `REF-` SKUs for refurbished devices, but some rows have
 * no `condition` value yet. In that case the SKU is the source of truth so the
 * shop, the merchant feed and the structured data never disagree.
 */
export function resolveProductCondition(product: ConditionSource): ProductCondition {
  if (product.condition === 'refurbished' || product.condition === 'used') {
    return product.condition;
  }
  if (/^REF-/i.test(product.sku || '')) {
    return 'refurbished';
  }
  return 'new';
}

export function isRefurbishedProduct(product: ConditionSource): boolean {
  return resolveProductCondition(product) === 'refurbished';
}

export const SCHEMA_ITEM_CONDITION: Record<ProductCondition, string> = {
  new: 'https://schema.org/NewCondition',
  refurbished: 'https://schema.org/RefurbishedCondition',
  used: 'https://schema.org/UsedCondition',
};

/** Translation key for the condition label. */
export function conditionTranslationKey(condition: ProductCondition): string {
  if (condition === 'refurbished') return 'product.conditionRefurbished';
  if (condition === 'used') return 'product.conditionUsed';
  return 'product.conditionNew';
}
