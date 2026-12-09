import { API_CONFIG } from '../../constants/config';

export class ApiNotConfiguredError extends Error {
  constructor(message = 'Backend API base URL is not configured.') {
    super(message);
    this.name = 'ApiNotConfiguredError';
    this.code = 'API_NOT_CONFIGURED';
  }
}

export function isApiConfigured() {
  return Boolean(API_CONFIG.BASE_URL && API_CONFIG.BASE_URL.trim().length > 0);
}

/**
 * Lightweight fetch wrapper ready for Qwickly REST backend integration.
 */
export async function apiRequest(endpoint, options = {}) {
  if (!isApiConfigured()) {
    throw new ApiNotConfiguredError();
  }

  const baseUrl = API_CONFIG.BASE_URL.replace(/\/+$/, '');
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT_MS);

  try {
    const response = await fetch(`${baseUrl}${path}`, {
      method: options.method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
      signal: controller.signal,
    });

    const data = await response.json().catch(() => null);
    if (!response.ok) {
      const error = new Error(
        data?.message || `Request failed with status ${response.status}`,
      );
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return data;
  } finally {
    clearTimeout(timeoutId);
  }
}

export default { apiRequest, isApiConfigured, ApiNotConfiguredError };
