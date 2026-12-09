import { useCallback, useEffect, useState } from 'react';
import {
  downloadOrderInvoice,
  loadOrderDetails,
  submitOrderFeedback,
  validateReorderItems,
} from '../../../services/api/orders';
import { applyReorderToCart } from '../../cart/hooks/useCart';
import { calculatePricing } from '../../cart/hooks/usePricing';
import {
  getSyncedOrderPatch,
  normalizeOrderMode,
  syncOrderUpdate,
} from './useOrders';

export function useReorder() {
  const [isReordering, setIsReordering] = useState(false);
  const [reorderError, setReorderError] = useState(null);
  const [reorderNotice, setReorderNotice] = useState(null);

  const clearReorderFeedback = useCallback(() => {
    setReorderError(null);
    setReorderNotice(null);
  }, []);

  const triggerReorder = useCallback(async (orderId, navigation) => {
    if (!orderId) {
      setReorderError('Order ID is missing for reorder.');
      return { ok: false };
    }

    setIsReordering(true);
    setReorderError(null);
    setReorderNotice(null);

    try {
      const validation = await validateReorderItems(orderId);
      const rawItems = Array.isArray(validation?.items) ? validation.items : [];
      const eligibleItems = rawItems
        .filter(item => item && item.available !== false && Number(item.quantity) > 0)
        .map(item => ({
          id: item.id,
          name: item.name,
          basePrice: Number(item.currentPrice ?? item.price ?? 0),
          price: Number(item.currentPrice ?? item.price ?? 0),
          quantity: Number(item.quantity),
          isVeg: item.isVeg !== false,
          available: true,
          selectedSizeId: item.selectedSizeId || null,
          selectedMilkId: item.selectedMilkId || null,
          customisationShort: item.customisationShort || '',
          customisationFull: item.customisationFull || item.customisationShort || '',
          description: item.description || '',
          imageUri: item.imageUri || null,
        }));

      const unavailableItems = Array.isArray(validation?.unavailableItems)
        ? validation.unavailableItems
        : rawItems.filter(item => item && item.available === false);

      if (eligibleItems.length === 0) {
        const msg =
          unavailableItems.length > 0
            ? 'All items from this order are currently unavailable or discontinued.'
            : 'No eligible items could be added to your cart.';
        setReorderError(msg);
        return { ok: false, unavailableItems };
      }

      const mode = normalizeOrderMode(validation?.mode);
      const pricing = calculatePricing({
        items: eligibleItems,
        appliedCoupon: null,
        mode,
      });

      const applied = applyReorderToCart({
        items: eligibleItems,
        mode,
        pickupStoreId: validation?.pickupStoreId || null,
      });

      if (!applied) {
        setReorderError('Could not update cart with validated reorder items.');
        return { ok: false, unavailableItems };
      }

      if (unavailableItems.length > 0) {
        const names = unavailableItems
          .map(item => item.name)
          .filter(Boolean)
          .join(', ');
        setReorderNotice(
          names
            ? `Added available items to cart. Unavailable items skipped: ${names}.`
            : 'Added available items to cart. Some unavailable items were skipped.',
        );
      }

      const routeNames = navigation?.getState?.()?.routeNames || [];
      if (routeNames.includes('Cart')) {
        navigation.navigate('Cart');
      } else if (routeNames.includes('cart/index')) {
        navigation.navigate('cart/index');
      } else if (typeof navigation?.navigate === 'function') {
        navigation.navigate('Cart');
      }

      return {
        ok: true,
        items: eligibleItems,
        unavailableItems,
        pricing,
      };
    } catch (requestError) {
      setReorderError(
        requestError instanceof Error
          ? requestError.message
          : 'Reorder could not be completed.',
      );
      return { ok: false };
    } finally {
      setIsReordering(false);
    }
  }, []);

  return {
    isReordering,
    reorderError,
    reorderNotice,
    clearReorderFeedback,
    triggerReorder,
  };
}

export function useOrder(orderId) {
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    if (!orderId) {
      setOrder(null);
      setError('No order was selected.');
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const data = await loadOrderDetails(orderId);
      const patch = getSyncedOrderPatch(orderId);
      const merged = data ? (patch ? { ...data, ...patch } : data) : null;
      setOrder(merged);
      if (merged) {
        syncOrderUpdate(orderId, merged);
      }
    } catch (requestError) {
      setOrder(null);
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Order details could not be loaded.',
      );
    } finally {
      setIsLoading(false);
    }
  }, [orderId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return {
    order,
    isLoading,
    error,
    refresh,
  };
}

export function useOrderFeedback(
  orderId,
  { initialRating = 0, initialComment = '' } = {},
) {
  const [rating, setRating] = useState(
    typeof initialRating === 'number' ? initialRating : 0,
  );
  const [comment, setComment] = useState(
    typeof initialComment === 'string' ? initialComment : '',
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const resetFeedback = useCallback(() => {
    setRating(0);
    setComment('');
    setSubmitError(null);
    setIsSubmitted(false);
  }, []);

  const submit = useCallback(async () => {
    if (rating < 1 || rating > 5) {
      setSubmitError('Please select a rating before submitting.');
      return false;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await submitOrderFeedback({
        orderId,
        rating,
        comment: comment.trim(),
      });
      setIsSubmitted(true);
      syncOrderUpdate(orderId, { feedbackSubmitted: true, userRating: rating });
      return true;
    } catch (requestError) {
      setSubmitError(
        requestError instanceof Error
          ? requestError.message
          : 'Could not submit order feedback.',
      );
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [comment, orderId, rating]);

  return {
    rating,
    setRating,
    comment,
    setComment,
    isSubmitting,
    submitError,
    isSubmitted,
    submit,
    resetFeedback,
  };
}

export function useInvoiceDownload() {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadMessage, setDownloadMessage] = useState(null);
  const [downloadError, setDownloadError] = useState(null);

  const clearDownloadState = useCallback(() => {
    setDownloadMessage(null);
    setDownloadError(null);
  }, []);

  const triggerDownload = useCallback(async orderId => {
    setIsDownloading(true);
    setDownloadMessage(null);
    setDownloadError(null);

    try {
      const result = await downloadOrderInvoice(orderId);
      setDownloadMessage(
        result?.filePath
          ? `Invoice saved to ${result.filePath}`
          : 'Invoice downloaded.',
      );
      return result;
    } catch (requestError) {
      setDownloadError(
        requestError instanceof Error
          ? requestError.message
          : 'Could not download invoice.',
      );
      return null;
    } finally {
      setIsDownloading(false);
    }
  }, []);

  return {
    isDownloading,
    downloadMessage,
    downloadError,
    clearDownloadState,
    triggerDownload,
  };
}
