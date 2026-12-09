import { Linking, NativeModules, PermissionsAndroid, Platform } from 'react-native';

export const PERMISSION_STATUS = {
  IDLE: 'idle',
  GRANTED: 'granted',
  DENIED: 'denied',
  BLOCKED: 'blocked',
  UNAVAILABLE: 'unavailable',
};

function getQwicklyLocationModule() {
  return NativeModules?.QwicklyLocation || null;
}

/**
 * Requests only foreground location permission via native OS dialogs.
 */
export async function requestForegroundLocationPermission() {
  const locationModule = getQwicklyLocationModule();

  if (Platform.OS === 'android') {
    const permission = PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION;
    const alreadyGranted = await PermissionsAndroid.check(permission);
    if (alreadyGranted) {
      return PERMISSION_STATUS.GRANTED;
    }

    const result = await PermissionsAndroid.request(permission, {
      title: 'Allow Qwikly to access your location?',
      message:
        'Qwikly uses your current location while using the app to show nearby restaurants and accurate delivery times.',
      buttonPositive: 'Allow',
      buttonNegative: "Don't Allow",
    });

    if (result === PermissionsAndroid.RESULTS.GRANTED) {
      return PERMISSION_STATUS.GRANTED;
    }
    if (result === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
      return PERMISSION_STATUS.BLOCKED;
    }
    return PERMISSION_STATUS.DENIED;
  }

  if (Platform.OS === 'ios') {
    const geo = global?.navigator?.geolocation;
    if (locationModule?.requestWhenInUseAuthorization) {
      const status = await locationModule.requestWhenInUseAuthorization();
      return status || PERMISSION_STATUS.GRANTED;
    }
    if (geo?.requestAuthorization) {
      geo.requestAuthorization('whenInUse');
      return PERMISSION_STATUS.GRANTED;
    }
    return PERMISSION_STATUS.UNAVAILABLE;
  }

  return PERMISSION_STATUS.UNAVAILABLE;
}

/**
 * Retrieves current device coordinates using native Android LocationManager
 * or standard iOS/RN geolocation when available.
 */
export async function getCurrentDevicePosition() {
  const locationModule = getQwicklyLocationModule();
  if (locationModule?.getCurrentLocation) {
    return locationModule.getCurrentLocation();
  }

  const geo = global?.navigator?.geolocation;
  if (geo?.getCurrentPosition) {
    return new Promise((resolve, reject) => {
      geo.getCurrentPosition(
        position => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
          });
        },
        err => reject(new Error(err?.message || 'Unable to fetch device location.')),
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
      );
    });
  }

  const error = new Error(
    'Native location service is unavailable on this platform.',
  );
  error.code = 'LOCATION_UNAVAILABLE';
  throw error;
}

export async function openDeviceLocationSettings() {
  await Linking.openSettings();
}
