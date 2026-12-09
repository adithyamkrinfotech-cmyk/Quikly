import { useEffect, useState } from 'react';

const DEFAULT_SETTINGS = {
  pushNotifications: true,
  promotionalNotifications: false,
  transactionalNotifications: true,
  maskedPhoneNumber: true,
  shareLiveLocationWithRider: true,
  personalisedRecommendations: true,
  shareUsageData: true,
  appLock: false,
  confirmPaymentsWithBiometrics: true,
};

let settings = { ...DEFAULT_SETTINGS };
const listeners = new Set();

function notifyListeners() {
  listeners.forEach(listener => listener({ ...settings }));
}

export function useSettings() {
  const [state, setState] = useState(settings);

  useEffect(() => {
    const listener = nextSettings => setState(nextSettings);
    listeners.add(listener);
    return () => listeners.delete(listener);
  }, []);

  const setSetting = (key, value) => {
    if (!Object.prototype.hasOwnProperty.call(DEFAULT_SETTINGS, key)) {
      return;
    }

    settings = { ...settings, [key]: Boolean(value) };
    notifyListeners();
  };

  return { ...state, setSetting };
}