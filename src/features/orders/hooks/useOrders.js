import { useCallback, useEffect, useMemo, useState } from 'react';
import { loadOrders } from '../../../services/api/orders';

export const ORDER_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'ongoing', label: 'Ongoing' },
  { id: 'completed', label: 'Completed' },
  { id: 'cancelled', label: 'Cancelled' },
];

export function normalizeOrderMode(rawMode) {
  const mode = String(rawMode || 'delivery')
    .trim()
    .toLowerCase();
  if (mode === 'pickup' || mode === 'pick_up' || mode === 'takeaway') {
    return 'pickup';
  }
  return 'delivery';
}

export function normalizeOrderStatus(rawStatus) {
  const status = String(rawStatus || '')
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, '_');

  if (['pending', 'order_pending', 'placed', 'ongoing'].includes(status)) {
    return 'pending';
  }
  if (['accepted', 'order_accepted', 'confirmed', 'preparing'].includes(status)) {
    return 'accepted';
  }
  if (['food_ready', 'ready', 'ready_for_pickup'].includes(status)) {
    return 'food_ready';
  }
  if (['dispatched', 'food_dispatched', 'out_for_delivery'].includes(status)) {
    return 'dispatched';
  }
  if (['delivered', 'food_delivered'].includes(status)) {
    return 'delivered';
  }
  if (['picked_up', 'pickedup', 'collected'].includes(status)) {
    return 'picked_up';
  }
  if (status === 'completed') {
    return 'completed';
  }
  if (['cancelled', 'canceled'].includes(status)) {
    return 'cancelled';
  }
  if (['rejected', 'declined'].includes(status)) {
    return 'rejected';
  }
  if (['failed', 'payment_failed'].includes(status)) {
    return 'failed';
  }
  return status || 'pending';
}

export function getOrderCategory(rawStatus) {
  const normalized = normalizeOrderStatus(rawStatus);
  if (
    ['pending', 'accepted', 'food_ready', 'dispatched'].includes(normalized)
  ) {
    return 'ongoing';
  }
  if (['delivered', 'picked_up', 'completed'].includes(normalized)) {
    return 'completed';
  }
  if (['cancelled', 'rejected', 'failed'].includes(normalized)) {
    return 'cancelled';
  }
  return 'ongoing';
}

export function getOrderStatusBadge(rawStatus) {
  const category = getOrderCategory(rawStatus);
  const normalized = normalizeOrderStatus(rawStatus);
  if (category === 'completed') {
    return { category, label: 'Completed' };
  }
  if (category === 'cancelled') {
    return {
      category,
      label:
        normalized === 'failed'
          ? 'Failed'
          : normalized === 'rejected'
          ? 'Rejected'
          : 'Cancelled',
    };
  }
  return { category: 'ongoing', label: 'Ongoing' };
}

export function canTrackOrder(order) {
  if (!order) {
    return false;
  }
  return getOrderCategory(order.status) === 'ongoing';
}

export function canReorderOrder(order) {
  if (!order) {
    return false;
  }
  const category = getOrderCategory(order.status);
  return category === 'completed' || category === 'cancelled';
}

function sortOrdersLatestFirst(orders) {
  return [...orders].sort((a, b) => {
    const timeA = a?.placedAtTimestamp ? Number(a.placedAtTimestamp) : 0;
    const timeB = b?.placedAtTimestamp ? Number(b.placedAtTimestamp) : 0;
    if (timeA !== timeB) {
      return timeB - timeA;
    }
    const dateA = a?.createdAt ? new Date(a.createdAt).getTime() : 0;
    const dateB = b?.createdAt ? new Date(b.createdAt).getTime() : 0;
    return dateB - dateA;
  });
}

let syncedOrderPatches = {};
const orderSyncListeners = new Set();

export function syncOrderUpdate(orderId, patch) {
  if (!orderId || !patch || typeof patch !== 'object') {
    return;
  }
  syncedOrderPatches = {
    ...syncedOrderPatches,
    [orderId]: {
      ...(syncedOrderPatches[orderId] || {}),
      ...patch,
    },
  };
  orderSyncListeners.forEach(listener => listener(orderId, patch));
}

export function getSyncedOrderPatch(orderId) {
  return orderId ? syncedOrderPatches[orderId] || null : null;
}

export function useOrders() {
  const [orders, setOrders] = useState(null);
  const [filter, setFilter] = useState('all');
  const [nextCursor, setNextCursor] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const listener = (updatedOrderId, patch) => {
      setOrders(prev => {
        if (!Array.isArray(prev)) {
          return prev;
        }
        let didChange = false;
        const next = prev.map(item => {
          if (item.id !== updatedOrderId && item.orderCode !== updatedOrderId) {
            return item;
          }
          const hasDiff = Object.keys(patch).some(
            key => item[key] !== patch[key],
          );
          if (!hasDiff) {
            return item;
          }
          didChange = true;
          return { ...item, ...patch };
        });
        return didChange ? next : prev;
      });
    };
    orderSyncListeners.add(listener);
    return () => {
      orderSyncListeners.delete(listener);
    };
  }, []);

  const fetchOrdersPage = useCallback(
    async ({ cursor = null, append = false, refreshing = false } = {}) => {
      if (append) {
        setIsLoadingMore(true);
      } else if (refreshing) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setError(null);

      try {
        const response = await loadOrders({ cursor });
        const list = Array.isArray(response)
          ? response
          : Array.isArray(response?.orders)
          ? response.orders
          : [];

        const patchedList = list.map(order => {
          const patch =
            getSyncedOrderPatch(order.id) ||
            getSyncedOrderPatch(order.orderCode);
          return patch ? { ...order, ...patch } : order;
        });

        setOrders(prev => {
          const combined =
            append && Array.isArray(prev)
              ? [...prev, ...patchedList]
              : patchedList;
          return sortOrdersLatestFirst(combined);
        });
        setNextCursor(response?.nextCursor || null);
        setHasMore(Boolean(response?.hasMore));
      } catch (requestError) {
        if (!append) {
          setOrders(null);
          setNextCursor(null);
          setHasMore(false);
        }
        setError(
          requestError instanceof Error
            ? requestError.message
            : 'Orders could not be loaded.',
        );
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
        setIsLoadingMore(false);
      }
    },
    [],
  );

  useEffect(() => {
    fetchOrdersPage();
  }, [fetchOrdersPage]);

  const refresh = useCallback(
    () => fetchOrdersPage({ refreshing: true }),
    [fetchOrdersPage],
  );

  const loadMore = useCallback(() => {
    if (!hasMore || isLoadingMore || isLoading || !nextCursor) {
      return Promise.resolve();
    }
    return fetchOrdersPage({ cursor: nextCursor, append: true });
  }, [fetchOrdersPage, hasMore, isLoading, isLoadingMore, nextCursor]);

  const filteredOrders = useMemo(() => {
    if (!Array.isArray(orders)) {
      return null;
    }
    if (filter === 'all') {
      return orders;
    }
    return orders.filter(order => getOrderCategory(order.status) === filter);
  }, [filter, orders]);

  return {
    orders: filteredOrders,
    allOrdersCount: Array.isArray(orders) ? orders.length : 0,
    filter,
    setFilter,
    hasMore,
    isLoading,
    isRefreshing,
    isLoadingMore,
    error,
    refresh,
    loadMore,
  };
}
