import { useCallback, useEffect, useRef, useState } from 'react';
import { PermissionsAndroid, Platform } from 'react-native';
import {
  loadOrderTracking,
  subscribeToOrderTracking,
} from '../../../services/api/orders';
import {
  getOrderCategory,
  getSyncedOrderPatch,
  normalizeOrderMode,
  normalizeOrderStatus,
  syncOrderUpdate,
} from './useOrders';

const STALE_THRESHOLD_MS = 90000;

export function useOrderTracking(orderId, { initialOrder = null } = {}) {
  const [tracking, setTracking] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [connectionState, setConnectionState] = useState('idle');
  const [lastUpdatedAt, setLastUpdatedAt] = useState(null);
  const [isStale, setIsStale] = useState(false);
  const [locationPermission, setLocationPermission] = useState('unknown');

  const subscriptionRef = useRef(null);

  const checkLocationPermission = useCallback(async () => {
    if (Platform.OS !== 'android') {
      setLocationPermission('granted');
      return 'granted';
    }
    try {
      const granted = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );
      const status = granted ? 'granted' : 'denied';
      setLocationPermission(status);
      return status;
    } catch {
      setLocationPermission('denied');
      return 'denied';
    }
  }, []);

  const requestLocationPermission = useCallback(async () => {
    if (Platform.OS !== 'android') {
      setLocationPermission('granted');
      return 'granted';
    }
    try {
      const result = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message:
            'Allow location access to view delivery tracking relative to your location.',
          buttonPositive: 'Allow',
          buttonNegative: 'Deny',
        },
      );
      const status =
        result === PermissionsAndroid.RESULTS.GRANTED
          ? 'granted'
          : result === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN
          ? 'never_ask_again'
          : 'denied';
      setLocationPermission(status);
      return status;
    } catch {
      setLocationPermission('denied');
      return 'denied';
    }
  }, []);

  const applyTrackingUpdate = useCallback(
    payload => {
      if (!payload || typeof payload !== 'object') {
        return;
      }
      const nextStatus = payload.status
        ? normalizeOrderStatus(payload.status)
        : undefined;
      setTracking(prev => ({
        ...(prev || {}),
        ...payload,
        ...(nextStatus ? { status: nextStatus } : {}),
      }));
      setLastUpdatedAt(Date.now());
      setIsStale(false);

      if (orderId) {
        syncOrderUpdate(orderId, {
          ...(nextStatus ? { status: nextStatus } : {}),
          ...(payload.etaText !== undefined ? { etaText: payload.etaText } : {}),
          ...(payload.etaMinutes !== undefined
            ? { etaMinutes: payload.etaMinutes }
            : {}),
          ...(payload.rider !== undefined ? { rider: payload.rider } : {}),
        });
      }
    },
    [orderId],
  );

  const refresh = useCallback(async () => {
    if (!orderId) {
      setTracking(null);
      setError('No order ID was provided for tracking.');
      setConnectionState('unavailable');
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const snapshot = await loadOrderTracking(orderId);
      const patch = getSyncedOrderPatch(orderId);
      const nextSnapshot = snapshot
        ? patch
          ? { ...snapshot, ...patch }
          : snapshot
        : null;
      setTracking(nextSnapshot);
      if (nextSnapshot) {
        setLastUpdatedAt(Date.now());
        setIsStale(false);
        syncOrderUpdate(orderId, nextSnapshot);
      }
    } catch (requestError) {
      setTracking(null);
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Order tracking could not be loaded.',
      );
    } finally {
      setIsLoading(false);
    }
  }, [orderId]);

  useEffect(() => {
    checkLocationPermission();
    refresh();
  }, [checkLocationPermission, refresh]);

  const resolvedMode = normalizeOrderMode(tracking?.mode || initialOrder?.mode);
  const activeStatus = tracking?.status || initialOrder?.status;
  const isClosedOrder = Boolean(
    activeStatus && getOrderCategory(activeStatus) !== 'ongoing',
  );

  useEffect(() => {
    if (!orderId) {
      return undefined;
    }

    if (isClosedOrder) {
      setConnectionState('idle');
      return undefined;
    }

    if (typeof subscriptionRef.current === 'function') {
      subscriptionRef.current();
      subscriptionRef.current = null;
    }

    setConnectionState('connecting');
    const unsubscribe = subscribeToOrderTracking(orderId, {
      mode: resolvedMode,
      onUpdate: payload => {
        setConnectionState('live');
        applyTrackingUpdate(payload);
      },
      onConnectionChange: nextState => {
        setConnectionState(nextState || 'reconnecting');
      },
      onError: () => {
        setConnectionState('unavailable');
      },
    });

    subscriptionRef.current = unsubscribe;

    return () => {
      if (typeof subscriptionRef.current === 'function') {
        subscriptionRef.current();
        subscriptionRef.current = null;
      }
    };
  }, [applyTrackingUpdate, isClosedOrder, orderId, resolvedMode]);

  useEffect(() => {
    if (!lastUpdatedAt) {
      return undefined;
    }
    const timer = setInterval(() => {
      if (Date.now() - lastUpdatedAt > STALE_THRESHOLD_MS) {
        setIsStale(true);
      }
    }, 15000);
    return () => clearInterval(timer);
  }, [lastUpdatedAt]);

  return {
    tracking,
    isLoading,
    error,
    connectionState,
    lastUpdatedAt,
    isStale,
    locationPermission,
    checkLocationPermission,
    requestLocationPermission,
    refresh,
  };
}
