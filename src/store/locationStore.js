
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { LOCATION_CONFIG } from '../constants/config';
import { locationApi } from '../features/location/api';
import { createLocationState } from '../models/address';
import { PERMISSION_STATUS } from '../services/location/geolocation';

const LocationContext = createContext(null);

export function LocationProvider({ children }) {
  const [currentLocation, setCurrentLocation] = useState(() =>
    createLocationState(LOCATION_CONFIG.DEFAULT_DELIVERY_LOCATION),
  );
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [permissionStatus, setPermissionStatus] = useState(
    PERMISSION_STATUS.IDLE,
  );
  const [isLocating, setIsLocating] = useState(false);
  const [isSavingAddress, setIsSavingAddress] = useState(false);

  useEffect(() => {
    let active = true;

    locationApi
      .listAddresses()
      .then(addresses => {
        if (!active) {
          return;
        }

        setSavedAddresses(current =>
          current.length > 0 ? current : addresses,
        );

        if (addresses.length > 0) {
          setSelectedAddressId(current => current || addresses[0].id);
        }
      })
      .catch(() => {
        // Keep the locally saved addresses if the API is unavailable.
      });

    return () => {
      active = false;
    };
  }, []);

  const selectedAddress = useMemo(
    () =>
      savedAddresses.find(address => address.id === selectedAddressId) || null,
    [savedAddresses, selectedAddressId],
  );

  const setDeliveryLocation = useCallback(locationInput => {
    setCurrentLocation(createLocationState(locationInput));
  }, []);

  const selectAddress = useCallback(
    addressOrId => {
      const address =
        typeof addressOrId === 'object'
          ? addressOrId
          : savedAddresses.find(item => item.id === addressOrId);

      if (!address) {
        return;
      }

      setSelectedAddressId(address.id);
      setCurrentLocation(locationApi.addressToLocation(address));
    },
    [savedAddresses],
  );

  const deleteAddress = useCallback(
    addressId => {
      setSavedAddresses(current =>
        current.filter(address => address.id !== addressId),
      );

      if (selectedAddressId === addressId) {
        const remaining = savedAddresses.filter(
          address => address.id !== addressId,
        );
        const nextAddress = remaining[0] || null;

        setSelectedAddressId(nextAddress?.id || null);

        if (nextAddress) {
          setCurrentLocation(locationApi.addressToLocation(nextAddress));
        }
      }
    },
    [savedAddresses, selectedAddressId],
  );

  const detectCurrentLocation = useCallback(async () => {
    setIsLocating(true);
    try {
      const result = await locationApi.requestAndFetchCurrentLocation();
      setPermissionStatus(result.permissionStatus);

      if (result.location) {
        setCurrentLocation(result.location);
      }

      return result;
    } finally {
      setIsLocating(false);
    }
  }, []);

  const checkAndApplyPincode = useCallback(async pincode => {
    const result = await locationApi.checkPincode(pincode);

    if (result.serviceable && result.location) {
      setCurrentLocation(result.location);
    }

    return result;
  }, []);

  const saveNewAddress = useCallback(async formValues => {
    setIsSavingAddress(true);

    try {
      const saved = await locationApi.saveAddress(formValues);

      setSavedAddresses(current => [
        saved,
        ...current.filter(address => address.id !== saved.id),
      ]);

      setSelectedAddressId(saved.id);
      setCurrentLocation(locationApi.addressToLocation(saved));

      return saved;
    } finally {
      setIsSavingAddress(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      currentLocation,
      savedAddresses,
      selectedAddress,
      selectedAddressId,
      permissionStatus,
      isLocating,
      isSavingAddress,
      setDeliveryLocation,
      selectAddress,
      deleteAddress,
      detectCurrentLocation,
      checkAndApplyPincode,
      saveNewAddress,
    }),
    [
      currentLocation,
      savedAddresses,
      selectedAddress,
      selectedAddressId,
      permissionStatus,
      isLocating,
      isSavingAddress,
      setDeliveryLocation,
      selectAddress,
      deleteAddress,
      detectCurrentLocation,
      checkAndApplyPincode,
      saveNewAddress,
    ],
  );

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocationStore() {
  const ctx = useContext(LocationContext);

  if (!ctx) {
    throw new Error('useLocationStore must be used inside LocationProvider');
  }

  return ctx;
}

export default LocationProvider;
