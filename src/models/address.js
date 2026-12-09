export const ADDRESS_TYPES = {
  HOME: 'Home',
  OFFICE: 'Office',
  OTHER: 'Other',
};

export function validatePincode(rawPincode) {
  const cleaned = String(rawPincode || '').trim();
  if (!cleaned) {
    return { valid: false, value: '', error: 'Please enter a 6-digit pincode.' };
  }
  if (!/^\d{6}$/.test(cleaned)) {
    return {
      valid: false,
      value: cleaned,
      error: 'Enter a valid 6-digit numeric pincode.',
    };
  }
  return { valid: true, value: cleaned, error: '' };
}

export function validateAddressForm(values) {
  const errors = {};

  if (!String(values.houseNumber || '').trim()) {
    errors.houseNumber = 'House Number / Tower / Block is required.';
  }
  if (!String(values.streetAddress || '').trim()) {
    errors.streetAddress = 'Building, Street, or Area is required.';
  }
  if (!String(values.locality || '').trim()) {
    errors.locality = 'Locality / Town is required.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createLocationState(input = {}) {
  return {
    label: String(input.label || '').trim(),
    city: String(input.city || 'Bengaluru').trim(),
    area: String(input.area || 'JP Nagar 3rd Phase').trim(),
    pincode: String(input.pincode || '').trim(),
    addressLine: String(input.addressLine || '').trim(),
    latitude: typeof input.latitude === 'number' ? input.latitude : null,
    longitude: typeof input.longitude === 'number' ? input.longitude : null,
    source: input.source || 'manual',
  };
}

export function createAddressPayload(values) {
  const type = values.addressType || ADDRESS_TYPES.HOME;
  const otherLabel = String(values.otherLabel || 'Parents Home').trim();

  return {
    id: values.id || `addr_${Date.now()}`,
    houseNumber: String(values.houseNumber || '').trim(),
    streetAddress: String(values.streetAddress || '').trim(),
    locality: String(values.locality || '').trim(),
    city: String(values.city || '').trim(),
    pincode: String(values.pincode || '').trim(),
    addressType: type,
    label: type === ADDRESS_TYPES.OTHER ? otherLabel || 'Other' : type,
    createdAt: values.createdAt || new Date().toISOString(),
  };
}
