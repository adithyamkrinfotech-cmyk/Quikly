import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [itemsById, setItemsById] = useState({});

  const addItem = useCallback((item, customisation = null) => {
    setItemsById(prev => {
      const existing = prev[item.id];
      const nextQty = (existing?.quantity || 0) + 1;
      return {
        ...prev,
        [item.id]: {
          ...item,
          quantity: nextQty,
          customisation: customisation || existing?.customisation || null,
        },
      };
    });
  }, []);

  const decrementItem = useCallback(itemId => {
    setItemsById(prev => {
      const existing = prev[itemId];
      if (!existing) {
        return prev;
      }
      if (existing.quantity <= 1) {
        const next = { ...prev };
        delete next[itemId];
        return next;
      }
      return {
        ...prev,
        [itemId]: { ...existing, quantity: existing.quantity - 1 },
      };
    });
  }, []);

  const clearCart = useCallback(() => {
    setItemsById({});
  }, []);

  const totalCount = useMemo(
    () => Object.values(itemsById).reduce((sum, entry) => sum + entry.quantity, 0),
    [itemsById],
  );

  const totalAmount = useMemo(
    () =>
      Object.values(itemsById).reduce(
        (sum, entry) => sum + entry.price * entry.quantity,
        0,
      ),
    [itemsById],
  );

  const value = useMemo(
    () => ({
      itemsById,
      totalCount,
      totalAmount,
      addItem,
      decrementItem,
      clearCart,
    }),
    [itemsById, totalCount, totalAmount, addItem, decrementItem, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCartStore() {
  const ctx = useContext(CartContext);
  if (ctx) {
    return ctx;
  }

  // Fallback for isolated screen renders outside CartProvider
  return {
    itemsById: {},
    totalCount: 0,
    totalAmount: 0,
    addItem: () => {},
    decrementItem: () => {},
    clearCart: () => {},
  };
}

export default CartProvider;
