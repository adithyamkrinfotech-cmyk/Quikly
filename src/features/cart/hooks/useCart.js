import { useEffect, useState } from 'react';

export const AVAILABLE_COUPONS = [
  {
    id: 'coupon-1',
    code: 'FLAT50',
    title: 'Healthy Choices',
    description:
      'Get instant 150 discount on your cart value. An additional 100 discount will be added to your next order.',
    discountType: 'flat',
    discount: 150,
    displayValue: '₹ 150',
    displaySub: 'Discount',
    validityText: 'Valid till 3rd August 2025',
    minOrder: 699,
    isExpired: false,
  },
  {
    id: 'coupon-2',
    code: 'FAMILY',
    title: 'Family Feast',
    description: 'Special price on our family meal bundle!',
    discountType: 'percent',
    percent: 20,
    discount: 0,
    displayValue: '20%',
    displaySub: 'Discount',
    validityText: 'Valid till 3rd August 2025',
    minOrder: 500,
    isExpired: false,
  },
  {
    id: 'coupon-3',
    code: 'FEAST',
    title: 'Breakfast Delights',
    description: 'Free coffee with any breakfast item!',
    discountType: 'freebie',
    discount: 0,
    displayValue: 'Free',
    displaySub: 'Coffee',
    validityText: 'Valid till 3rd August 2025',
    minOrder: 150,
    requiresBreakfastItem: true,
    isExpired: false,
  },
  {
    id: 'coupon-4',
    code: 'FEAST',
    title: 'Healthy Choices',
    description:
      'Get instant 150 discount on your cart value. An additional 100 discount will be added to your next order.',
    discountType: 'flat',
    discount: 150,
    displayValue: '₹ 150',
    displaySub: 'Discount',
    validityText: 'Valid till 3rd August 2025',
    minOrder: 300,
    isExpired: false,
  },
];

export const PICKUP_STORES = [
  {
    id: 'store-1',
    name: 'Starbucks',
    address: 'Starbucks, 12th Main Road, JP Nagar, Bangalore - 560081',
  },
  {
    id: 'store-2',
    name: 'Starbucks - Indiranagar',
    address: 'Starbucks, 100 Feet Road, Indiranagar, Bangalore - 560038',
  },
];

const INITIAL_CART_ITEMS = [
  {
    id: 'item-1',
    name: 'Caramel Macchiato',
    basePrice: 375,
    price: 375,
    quantity: 1,
    isVeg: true,
    available: true,
    selectedSizeId: 'iced-tall',
    selectedMilkId: 'regular-milk',
    customisationShort: '+ Iced Venti, Hazelnut...',
    customisationFull: '+ Iced Venti, Hazelnut Syrup, Caramel Drizzle',
    description:
      'Freshly brewed espresso layered with velvety milk, sweet vanilla, and rich caramel drizzle.',
    nutritionInfo: '28 kcal, 6g Protein, 38g Carbs',
    allergenInfo: 'Contains gluten, Mustard, Milk',
    imageUri:
      'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'item-2',
    name: 'Classic Iced Coffee',
    basePrice: 375,
    price: 375,
    quantity: 1,
    isVeg: true,
    available: true,
    selectedSizeId: 'iced-tall',
    selectedMilkId: 'regular-milk',
    customisationShort: '+ Iced Venti, Hazelnut...',
    customisationFull: '+ Iced Venti, Hazelnut Syrup, Classic Cold Brew',
    description:
      'Smooth slow-steeped iced coffee served chilled over ice with creamy milk.',
    nutritionInfo: '24 kcal, 4g Protein, 29g Carbs',
    allergenInfo: 'Contains Milk',
    imageUri:
      'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=300&q=80',
  },
];

// Isolated temporary cart state until shared store is implemented.
let cartState = {
  items: INITIAL_CART_ITEMS,
  mode: 'delivery',
  selectedPickupStoreId: PICKUP_STORES[0].id,
  orderInstructions: '',
  deliveryInstructions: '',
  appliedCoupon: null,
  pendingAppliedCoupon: null,
};

const listeners = new Set();

function notifyListeners() {
  listeners.forEach(listener => listener({ ...cartState }));
}

export function validateCoupon(coupon, itemTotal = 0, items = []) {
  if (!coupon) {
    return {
      isValid: false,
      reason: 'NOT_FOUND',
    };
  }
  if (coupon.isExpired) {
    return {
      isValid: false,
      reason: 'INELIGIBLE',
      message: `Offer "${coupon.code}" has expired.`,
    };
  }
  if (coupon.requiresBreakfastItem) {
    const hasBreakfastItem = Array.isArray(items)
      ? items.some(item => item.category === 'breakfast')
      : false;
    if (!hasBreakfastItem) {
      return {
        isValid: false,
        reason: 'INELIGIBLE',
        message: 'Offer requires a breakfast item in the cart.',
      };
    }
  }
  if (Number(coupon.minOrder || 0) > Number(itemTotal || 0)) {
    return {
      isValid: false,
      reason: 'MIN_ORDER',
      minOrder: Number(coupon.minOrder),
      message: `Offer applicable above ${coupon.minOrder}/-`,
    };
  }
  return { isValid: true, reason: null, message: null };
}

export function useCart() {
  const [state, setState] = useState(cartState);

  useEffect(() => {
    const handler = nextState => setState(nextState);
    listeners.add(handler);
    return () => {
      listeners.delete(handler);
    };
  }, []);

  const selectedPickupStore =
    PICKUP_STORES.find(store => store.id === state.selectedPickupStoreId) ||
    PICKUP_STORES[0];

  const incrementItem = id => {
    cartState = {
      ...cartState,
      items: cartState.items.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    };
    notifyListeners();
  };

  const decrementItem = id => {
    cartState = {
      ...cartState,
      items: cartState.items
        .map(item =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter(item => item.quantity > 0),
    };
    notifyListeners();
  };

  const updateItemCustomisation = ({
    itemId,
    selectedSize,
    selectedMilk,
    quantity,
    unitPrice,
  }) => {
    const summary = `+ ${selectedSize.label}, ${selectedMilk.label}`;
    cartState = {
      ...cartState,
      items: cartState.items.map(item =>
        item.id === itemId
          ? {
              ...item,
              price: unitPrice,
              quantity,
              selectedSizeId: selectedSize.id,
              selectedMilkId: selectedMilk.id,
              customisationShort: summary,
              customisationFull: summary,
            }
          : item,
      ),
    };
    notifyListeners();
  };

  const removeUnavailableItems = () => {
    cartState = {
      ...cartState,
      items: cartState.items.filter(item => item.available !== false),
    };
    notifyListeners();
  };

  const setMode = mode => {
    cartState = {
      ...cartState,
      mode,
    };
    notifyListeners();
  };

  const selectPickupStore = storeId => {
    cartState = {
      ...cartState,
      selectedPickupStoreId: storeId,
    };
    notifyListeners();
  };

  const setOrderInstructions = orderInstructions => {
    cartState = {
      ...cartState,
      orderInstructions,
    };
    notifyListeners();
  };

  const setDeliveryInstructions = deliveryInstructions => {
    cartState = {
      ...cartState,
      deliveryInstructions,
    };
    notifyListeners();
  };

  const applyCoupon = (coupon, { showConfirmation = false } = {}) => {
    cartState = {
      ...cartState,
      appliedCoupon: coupon,
      pendingAppliedCoupon: showConfirmation ? coupon : null,
    };
    notifyListeners();
  };

  const clearPendingAppliedCoupon = () => {
    cartState = {
      ...cartState,
      pendingAppliedCoupon: null,
    };
    notifyListeners();
  };

  const removeCoupon = () => {
    cartState = {
      ...cartState,
      appliedCoupon: null,
      pendingAppliedCoupon: null,
    };
    notifyListeners();
  };

  const resetDemoCart = () => {
    cartState = {
      items: INITIAL_CART_ITEMS,
      mode: 'delivery',
      selectedPickupStoreId: PICKUP_STORES[0].id,
      orderInstructions: '',
      deliveryInstructions: '',
      appliedCoupon: null,
      pendingAppliedCoupon: null,
    };
    notifyListeners();
  };

  return {
    items: state.items,
    mode: state.mode,
    pickupStores: PICKUP_STORES,
    selectedPickupStore,
    orderInstructions: state.orderInstructions,
    deliveryInstructions: state.deliveryInstructions,
    appliedCoupon: state.appliedCoupon,
    pendingAppliedCoupon: state.pendingAppliedCoupon,
    incrementItem,
    decrementItem,
    updateItemCustomisation,
    removeUnavailableItems,
    setMode,
    selectPickupStore,
    setOrderInstructions,
    setDeliveryInstructions,
    applyCoupon,
    clearPendingAppliedCoupon,
    removeCoupon,
    replaceCartForReorder: applyReorderToCart,
    resetDemoCart,
  };
}

export function applyReorderToCart({ items = [], mode, pickupStoreId } = {}) {
  const validItems = Array.isArray(items)
    ? items.filter(item => item && item.available !== false && Number(item.quantity) > 0)
    : [];

  if (validItems.length === 0) {
    return false;
  }

  cartState = {
    ...cartState,
    items: validItems,
    mode: mode === 'pickup' ? 'pickup' : 'delivery',
    selectedPickupStoreId:
      pickupStoreId || cartState.selectedPickupStoreId || PICKUP_STORES[0].id,
    appliedCoupon: null,
    pendingAppliedCoupon: null,
  };
  notifyListeners();
  return true;
}
