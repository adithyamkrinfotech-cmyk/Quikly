import { createAddressPayload, createLocationState } from '../../models/address';
import { apiRequest, isApiConfigured } from '../../services/api/client';
import { ENDPOINTS } from '../../services/api/endpoints';
import {
  checkPincodeAvailability,
  reverseGeocodePosition,
  searchLocations,
} from '../../services/location/geocoding';
import {
  getCurrentDevicePosition,
  openDeviceLocationSettings,
  PERMISSION_STATUS,
  requestForegroundLocationPermission,
} from '../../services/location/geolocation';

export const locationApi = {
  async requestAndFetchCurrentLocation() {
    const permissionStatus = await requestForegroundLocationPermission();
    if (permissionStatus !== PERMISSION_STATUS.GRANTED) {
      return { permissionStatus, location: null };
    }

    const position = await getCurrentDevicePosition();
    const location = await reverseGeocodePosition(position);
    return { permissionStatus, location };
  },

  async checkPincode(pincode) {
    return checkPincodeAvailability(pincode);
  },

  async search(query) {
    return searchLocations(query);
  },

  async openSettings() {
    return openDeviceLocationSettings();
  },

  async saveAddress(formValues) {
    const payload = createAddressPayload(formValues);

    if (isApiConfigured()) {
      const saved = await apiRequest(ENDPOINTS.ADDRESSES.CREATE, {
        method: 'POST',
        body: payload,
      });
      return createAddressPayload({ ...payload, ...saved });
    }

    return payload;
  },

  async listAddresses() {
    if (isApiConfigured()) {
      const data = await apiRequest(ENDPOINTS.ADDRESSES.LIST);
      return Array.isArray(data?.addresses) ? data.addresses : [];
    }
    return [];
  },

  addressToLocation(address) {
    return createLocationState({
      city: address.city || address.locality,
      area: [address.houseNumber, address.streetAddress, address.locality]
        .filter(Boolean)
        .join(', '),
      pincode: address.pincode || '',
      addressLine: [
        address.houseNumber,
        address.streetAddress,
        address.locality,
        address.city,
      ]
        .filter(Boolean)
        .join(', '),
      source: 'address',
    });
  },
};

export default locationApi;
