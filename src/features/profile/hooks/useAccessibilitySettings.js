import { useCallback, useEffect, useState } from 'react';
import { readStoredJson, writeStoredJson } from '../../../utils/storage';

const STORAGE_KEY = '@qwikly/accessibility-settings';
const TEXT_SIZES = ['small', 'medium', 'large', 'extraLarge'];
const DEFAULT_SETTINGS = {
  textSize: 'medium',
  usePhoneTextSize: false,
  readOrderUpdatesAloud: true,
  vibrateOnOrderUpdates: true,
  messageMeInsteadOfCalling: false,
  deliverToMyDoor: true,
};

let state = { ...DEFAULT_SETTINGS, ready: false, error: null };
let initialization;
let writeQueue = Promise.resolve();
const listeners = new Set();

function notifyListeners() {
  listeners.forEach(listener => listener({ ...state }));
}

function isValidSetting(key, value) {
  if (key === 'textSize') {
    return TEXT_SIZES.includes(value);
  }
  return (
    Object.prototype.hasOwnProperty.call(DEFAULT_SETTINGS, key) &&
    typeof value === 'boolean'
  );
}

async function initialize() {
  if (!initialization) {
    initialization = (async () => {
      try {
        const saved = await readStoredJson(STORAGE_KEY);
        if (saved !== null) {
          if (typeof saved !== 'object' || Array.isArray(saved)) {
            throw new Error('Stored accessibility preferences are invalid.');
          }
          Object.keys(saved).forEach(key => {
            if (!isValidSetting(key, saved[key])) {
              throw new Error('Stored accessibility preferences are invalid.');
            }
          });
          state = { ...state, ...saved };
        }
      } catch {
        state = {
          ...state,
          error: 'Accessibility preferences could not be loaded.',
        };
      } finally {
        state = { ...state, ready: true };
        notifyListeners();
      }
    })();
  }
  await initialization;
}

export function useAccessibilitySettings() {
  const [snapshot, setSnapshot] = useState({ ...state });

  useEffect(() => {
    const listener = nextState => setSnapshot(nextState);
    listeners.add(listener);
    initialize();
    return () => listeners.delete(listener);
  }, []);

  const setSetting = useCallback(async (key, value) => {
    if (!isValidSetting(key, value)) {
      throw new Error(`Invalid accessibility preference: ${key}`);
    }

    await initialize();
    let saved = false;
    const update = writeQueue.catch(() => {}).then(async () => {
      const nextSettings = { ...state, [key]: value, error: null };
      const persistedSettings = Object.fromEntries(
        Object.keys(DEFAULT_SETTINGS).map(settingKey => [
          settingKey,
          nextSettings[settingKey],
        ]),
      );

      try {
        await writeStoredJson(STORAGE_KEY, persistedSettings);
        state = nextSettings;
        saved = true;
      } catch {
        state = {
          ...state,
          error: 'Accessibility preference could not be saved.',
        };
      }
      notifyListeners();
    });
    writeQueue = update;
    await update;
    return saved;
  }, []);

  return { ...snapshot, setSetting };
}
