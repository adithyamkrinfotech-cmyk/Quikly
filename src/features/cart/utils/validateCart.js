export function validateCart({ items = [], selectedAddress = null, mode = 'delivery' }) {
  if (!Array.isArray(items) || items.length === 0) {
    return {
      isValid: false,
      reason: 'EMPTY_CART',
      message: 'Your cart is empty. Add items before checking out.',
    };
  }

  const unavailableItems = items.filter(item => item.available === false);
  if (unavailableItems.length > 0) {
    return {
      isValid: false,
      reason: 'UNAVAILABLE_ITEMS',
      unavailableItems,
      message: 'Some items in your cart are currently unavailable.',
    };
  }

  if (mode === 'delivery' && !selectedAddress) {
    return {
      isValid: false,
      reason: 'MISSING_ADDRESS',
      message: 'Please select or add a delivery address to continue.',
    };
  }

  return {
    isValid: true,
    reason: null,
    message: null,
  };
}
