/**
 * Application runtime configuration.
 * Set API_BASE_URL when connecting the Qwickly backend services.
 */
export const API_CONFIG = {
  BASE_URL: '',
  TIMEOUT_MS: 10000,
};

export const LOCATION_CONFIG = {
  PINCODE_LENGTH: 6,
  DEFAULT_DELIVERY_LOCATION: {
    label: 'Enter Location',
    city: 'Bengaluru',
    area: 'Select Delivery Location',
    pincode: '560078',
    addressLine: 'JP Nagar 3rd Phase, Bengaluru',
    source: 'default',
  },
};

export default { API_CONFIG, LOCATION_CONFIG };
