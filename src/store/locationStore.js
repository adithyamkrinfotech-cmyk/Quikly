import React, {
  createContext,
  useCallback,
  useContext,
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
  const [permissionStatus, setPermissionStatus] = useState(
    PERMISSION_STATUS.IDLE,
  );
  const [isLocating, setIsLocating] = useState(false);
  const [isSavingAddress, setIsSavingAddress] = useState(false);

  const setDeliveryLocation = useCallback(locationInput => {
    setCurrentLocation(createLocationState(locationInput));
  }, []);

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
      setSavedAddresses(prev => [saved, ...prev]);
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
      permissionStatus,
      isLocating,
      isSavingAddress,
      setDeliveryLocation,
      detectCurrentLocation,
      checkAndApplyPincode,
      saveNewAddress,
    }),
    [
      currentLocation,
      savedAddresses,
      permissionStatus,
      isLocating,
      isSavingAddress,
      setDeliveryLocation,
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
