import { useMemo } from 'react';

const DELIVERY_FEE = 100;
const PACKAGING_FEE = 20;
const TAX_RATE = 0.08;

export function getCouponDiscountAmount(appliedCoupon, itemTotal) {
  if (!appliedCoupon || itemTotal <= 0) {
    return 0;
  }
  if (appliedCoupon.discountType === 'percent') {
    const pct = Number(appliedCoupon.percent || 0);
    return Math.min(Math.round((itemTotal * pct) / 100), itemTotal);
  }
  if (appliedCoupon.discountType === 'freebie') {
    return 0;
  }
  return Math.min(Number(appliedCoupon.discount || 0), itemTotal);
}

export function calculatePricing({
  items = [],
  appliedCoupon = null,
  mode = 'delivery',
}) {
  const itemTotal = items.reduce((sum, item) => {
    if (item.available === false) {
      return sum;
    }
    return sum + Number(item.price || 0) * Number(item.quantity || 0);
  }, 0);

  if (itemTotal <= 0) {
    return {
      itemTotal: 0,
      discount: 0,
      deliveryCharge: 0,
      packagingCharge: 0,
      taxes: 0,
      totalCost: 0,
    };
  }

  const discount = getCouponDiscountAmount(appliedCoupon, itemTotal);
  const deliveryCharge = mode === 'delivery' ? DELIVERY_FEE : 0;
  const packagingCharge = PACKAGING_FEE;
  const taxes = Math.round(itemTotal * TAX_RATE);
  const totalCost = Math.max(
    0,
    itemTotal - discount + deliveryCharge + packagingCharge + taxes,
  );

  return {
    itemTotal,
    discount,
    deliveryCharge,
    packagingCharge,
    taxes,
    totalCost,
  };
}

export function usePricing(items, appliedCoupon, mode) {
  return useMemo(
    () => calculatePricing({ items, appliedCoupon, mode }),
    [items, appliedCoupon, mode],
  );
}
