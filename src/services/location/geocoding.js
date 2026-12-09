import { createLocationState, validatePincode } from '../../models/address';
import { apiRequest, isApiConfigured } from '../api/client';
import { ENDPOINTS } from '../api/endpoints';

const KNOWN_LOCATIONS = [
  {
    id: 'loc_equinox',
    city: 'Mumbai',
    area: 'Equinox Business Park',
    pincode: '400070',
    addressLine: 'Equinox Business Park, Kurla West, Mumbai 400070',
  },
  {
    id: 'loc_bandra',
    city: 'Mumbai',
    area: 'Bandra Kurla Complex',
    pincode: '400051',
    addressLine: 'BKC, Bandra East, Mumbai 400051',
  },
  {
    id: 'loc_andheri',
    city: 'Mumbai',
    area: 'Andheri West, Lokhandwala',
    pincode: '400053',
    addressLine: 'Lokhandwala Complex, Andheri West, Mumbai 400053',
  },
  {
    id: 'loc_powai',
    city: 'Mumbai',
    area: 'Hiranandani Gardens, Powai',
    pincode: '400076',
    addressLine: 'Hiranandani Gardens, Powai, Mumbai 400076',
  },
  {
    id: 'loc_lower_parel',
    city: 'Mumbai',
    area: 'Lower Parel, Kamala Mills',
    pincode: '400013',
    addressLine: 'Kamala Mills Compound, Lower Parel, Mumbai 400013',
  },
  {
    id: 'loc_koramangala',
    city: 'Bengaluru',
    area: 'Koramangala 4th Block',
    pincode: '560034',
    addressLine: 'Koramangala 4th Block, Bengaluru 560034',
  },
  {
    id: 'loc_cp',
    city: 'New Delhi',
    area: 'Connaught Place',
    pincode: '110001',
    addressLine: 'Connaught Place, New Delhi 110001',
  },
];

/**
 * Resolves native coordinates + optional platform Geocoder strings into a clean location object.
 */
export async function reverseGeocodePosition(position) {
  if (isApiConfigured()) {
    const response = await apiRequest(ENDPOINTS.LOCATION.REVERSE_GEOCODE, {
      method: 'POST',
      body: {
        latitude: position.latitude,
        longitude: position.longitude,
      },
    });
    return createLocationState({
      ...response,
      latitude: position.latitude,
      longitude: position.longitude,
      source: 'gps',
    });
  }

  const hasPlatformAddress = Boolean(position.city || position.area);
  if (hasPlatformAddress) {
    return createLocationState({
      city: position.city || 'Current Location',
      area:
        position.area ||
        position.addressLine ||
        `${position.latitude.toFixed(4)}, ${position.longitude.toFixed(4)}`,
      pincode: position.pincode || '',
      addressLine: position.addressLine || '',
      latitude: position.latitude,
      longitude: position.longitude,
      source: 'gps',
    });
  }

  return createLocationState({
    city: 'Current Location',
    area: `${position.latitude.toFixed(4)}, ${position.longitude.toFixed(4)}`,
    pincode: '',
    latitude: position.latitude,
    longitude: position.longitude,
    source: 'gps',
  });
}

/**
 * Validates and checks a 6-digit pincode for delivery serviceability.
 */
export async function checkPincodeAvailability(rawPincode) {
  const validation = validatePincode(rawPincode);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  if (isApiConfigured()) {
    const response = await apiRequest(
      `${ENDPOINTS.LOCATION.CHECK_PINCODE}?pincode=${encodeURIComponent(validation.value)}`,
    );
    return {
      serviceable: Boolean(response?.serviceable ?? true),
      location: createLocationState({
        ...response?.location,
        pincode: validation.value,
        source: 'pincode',
      }),
    };
  }

  const matched = KNOWN_LOCATIONS.find(item => item.pincode === validation.value);
  if (matched) {
    return {
      serviceable: true,
      location: createLocationState({ ...matched, source: 'pincode' }),
    };
  }

  return {
    serviceable: true,
    location: createLocationState({
      city: `Pincode ${validation.value}`,
      area: 'Serviceable Delivery Zone',
      pincode: validation.value,
      source: 'pincode',
    }),
  };
}

/**
 * Searches delivery locations via backend API when configured, or filters service areas.
 */
export async function searchLocations(query) {
  const trimmed = String(query || '').trim().toLowerCase();

  if (isApiConfigured()) {
    const response = await apiRequest(
      `${ENDPOINTS.LOCATION.SEARCH}?q=${encodeURIComponent(trimmed)}`,
    );
    return Array.isArray(response?.results) ? response.results : [];
  }

  if (!trimmed) {
    return KNOWN_LOCATIONS;
  }

  return KNOWN_LOCATIONS.filter(
    item =>
      item.city.toLowerCase().includes(trimmed) ||
      item.area.toLowerCase().includes(trimmed) ||
      item.pincode.includes(trimmed),
  );
}
