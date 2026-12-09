import AsyncStorage from '@react-native-async-storage/async-storage';

export async function readStoredJson(key) {
  const value = await AsyncStorage.getItem(key);
  return value === null ? null : JSON.parse(value);
}

export async function writeStoredJson(key, value) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}