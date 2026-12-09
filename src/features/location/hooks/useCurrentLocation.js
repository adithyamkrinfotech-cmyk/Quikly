import { useCallback, useState } from 'react';
import { Alert } from 'react-native';
import { PERMISSION_STATUS } from '../../../services/location/geolocation';
import { useLocationStore } from '../../../store/locationStore';
import { locationApi } from '../api';

/**
 * Coordinates foreground native location permission request,
 * device GPS retrieval, and denied / permanently-denied state handling.
 */
export function useCurrentLocation() {
  const { detectCurrentLocation, isLocating, permissionStatus } =
    useLocationStore();
  const [locationError, setLocationError] = useState('');

  const requestAndUpdateLocation = useCallback(async () => {
    setLocationError('');
    try {
      const result = await detectCurrentLocation();

      if (result.permissionStatus === PERMISSION_STATUS.GRANTED && result.location) {
        return { ok: true, status: result.permissionStatus, location: result.location };
      }

      if (result.permissionStatus === PERMISSION_STATUS.BLOCKED) {
        const message =
          'Location permission is permanently denied. Enable location access in Settings to detect your current location.';
        setLocationError(message);
        Alert.alert('Location Permission Required', message, [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Open Settings',
            onPress: () => {
              locationApi.openSettings();
            },
          },
        ]);
        return { ok: false, status: result.permissionStatus };
      }

      if (result.permissionStatus === PERMISSION_STATUS.DENIED) {
        const message =
          'Location permission was denied. You can try again, enter a pincode, or search your area.';
        setLocationError(message);
        return { ok: false, status: result.permissionStatus };
      }

      const unavailableMessage =
        'Location services are unavailable on this device. Please enter a pincode or search your area.';
      setLocationError(unavailableMessage);
      return { ok: false, status: result.permissionStatus };
    } catch (err) {
      const message =
        err?.message || 'Unable to fetch your current location right now.';
      setLocationError(message);
      return { ok: false, status: permissionStatus, error: message };
    }
  }, [detectCurrentLocation, permissionStatus]);

  const clearLocationError = useCallback(() => {
    setLocationError('');
  }, []);

  return {
    isLocating,
    permissionStatus,
    locationError,
    clearLocationError,
    requestAndUpdateLocation,
  };
}

export default useCurrentLocation;
