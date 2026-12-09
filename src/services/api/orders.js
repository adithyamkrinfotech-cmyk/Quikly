import { IntegrationUnavailableError } from './IntegrationUnavailableError';

export async function loadOrders() {
  throw new IntegrationUnavailableError('Orders');
}

export async function loadOrderDetails(orderId) {
  if (!orderId) {
    throw new Error('Order ID is required to load order details.');
  }
  throw new IntegrationUnavailableError('Order details');
}

export async function loadOrderTracking(orderId) {
  if (!orderId) {
    throw new Error('Order ID is required to track an order.');
  }
  throw new IntegrationUnavailableError('Order tracking');
}

export function subscribeToOrderTracking(orderId, { onError } = {}) {
  if (!orderId && typeof onError === 'function') {
    onError(new Error('Order ID is required for live tracking updates.'));
    return () => {};
  }

  if (typeof onError === 'function') {
    onError(new IntegrationUnavailableError('Realtime tracking'));
  }

  return () => {};
}

export async function validateReorderItems(orderId) {
  if (!orderId) {
    throw new Error('Order ID is required to reorder items.');
  }
  throw new IntegrationUnavailableError('Reorder validation');
}

export async function loadOrderSupportOptions(orderId) {
  if (!orderId) {
    throw new Error('Order ID is required to load support options.');
  }
  throw new IntegrationUnavailableError('Order support');
}

export async function submitOrderSupportRequest({ orderId, topicId }) {
  if (!orderId || !topicId) {
    throw new Error('Order ID and support topic are required.');
  }
  throw new IntegrationUnavailableError('Order support');
}

export async function submitOrderFeedback({ orderId, rating }) {
  if (!orderId) {
    throw new Error('Order ID is required to submit feedback.');
  }
  if (typeof rating !== 'number' || rating < 1 || rating > 5) {
    throw new Error('Please select a star rating between 1 and 5.');
  }
  throw new IntegrationUnavailableError('Order feedback');
}

export async function downloadOrderInvoice(orderId) {
  if (!orderId) {
    throw new Error('Order ID is required to download the invoice.');
  }
  throw new IntegrationUnavailableError('Invoice download');
}
