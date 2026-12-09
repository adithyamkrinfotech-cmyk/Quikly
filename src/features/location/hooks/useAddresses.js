import { useCallback, useEffect, useState } from 'react';
import {
  ADDRESS_TYPES,
  validateAddressForm,
} from '../../../models/address';
import { useLocationStore } from '../../../store/locationStore';
import { locationApi } from '../api';

export function useAddAddressForm({ initialValues = {}, onSaved } = {}) {
  const { saveNewAddress, isSavingAddress, currentLocation } =
    useLocationStore();

  const [values, setValues] = useState({
    houseNumber: initialValues.houseNumber || '',
    streetAddress: initialValues.streetAddress || '',
    locality: initialValues.locality || '',
    city: initialValues.city || currentLocation?.city || '',
    pincode: initialValues.pincode || currentLocation?.pincode || '',
    addressType: initialValues.addressType || ADDRESS_TYPES.HOME,
    otherLabel: initialValues.otherLabel || 'Parents Home',
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  const updateField = useCallback((field, value) => {
    setValues(prev => ({ ...prev, [field]: value }));
    setErrors(prev => {
      if (!prev[field]) {
        return prev;
      }
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setSubmitError('');
  }, []);

  const handleSaveAddress = useCallback(async () => {
    const validation = validateAddressForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return null;
    }

    try {
      const saved = await saveNewAddress(values);
      onSaved?.(saved);
      return saved;
    } catch (err) {
      setSubmitError(err?.message || 'Unable to save address. Please try again.');
      return null;
    }
  }, [values, saveNewAddress, onSaved]);

  return {
    values,
    errors,
    submitError,
    isSavingAddress,
    updateField,
    handleSaveAddress,
  };
}

export function useLocationSearchList() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    let active = true;
    setIsSearching(true);
    locationApi
      .search(query)
      .then(items => {
        if (active) {
          setResults(items);
        }
      })
      .catch(() => {
        if (active) {
          setResults([]);
        }
      })
      .finally(() => {
        if (active) {
          setIsSearching(false);
        }
      });

    return () => {
      active = false;
    };
  }, [query]);

  return {
    query,
    setQuery,
    results,
    isSearching,
  };
}

export default useAddAddressForm;
