export const COUPONS = [
  {
    id: 'healthy-flat50',
    title: 'Healthy Choices',
    code: 'FLAT50',
    description:
      'Get instant 150 discount on your cart value. An additional 100 discount will be added to your next order',
    discount: '₹150',
    discountLabel: 'Discount',
    validUntil: 'Valid till 3rd August 2025',
    bannerText: 'Order from these restaurants and save 20% on your next order',
  },
  {
    id: 'family-feast',
    title: 'Family Feast',
    code: 'FAMILY',
    description: 'Special price on our family meal bundle!',
    discount: '20%',
    discountLabel: 'Discount',
    validUntil: 'Valid till 3rd August 2025',
    bannerText: 'Order from these restaurants and save 20% on your next order',
  },
  {
    id: 'breakfast-delights',
    title: 'Breakfast Delights',
    code: 'FEAST',
    description: 'Free coffee with any breakfast item!',
    discount: 'Free',
    discountLabel: 'Coffee',
    validUntil: 'Valid till 3rd August 2025',
    bannerText: 'Order from these restaurants and save 20% on your next order',
  },
  {
    id: 'healthy-feast',
    title: 'Healthy Choices',
    code: 'FEAST',
    description:
      'Get instant 150 discount on your cart value. An additional 100 discount will be added to your next order',
    discount: '₹150',
    discountLabel: 'Discount',
    validUntil: 'Valid till 3rd August 2025',
    bannerText: 'Order from these restaurants and save 20% on your next order',
  },
];

export function useCoupons() {
  return { coupons: COUPONS };
}

export default useCoupons;
