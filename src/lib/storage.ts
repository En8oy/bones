import AsyncStorage from '@react-native-async-storage/async-storage';

/** JSON key-value storage (AsyncStorage → localStorage on web). */
export const storage = {
  async get<T>(key: string, fallback: T): Promise<T> {
    try {
      const raw = await AsyncStorage.getItem(key);
      return raw == null ? fallback : (JSON.parse(raw) as T);
    } catch {
      return fallback;
    }
  },
  async set<T>(key: string, value: T) {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage full / unavailable: keep the app usable in-memory
    }
  },
  remove: (key: string) => AsyncStorage.removeItem(key),
};
