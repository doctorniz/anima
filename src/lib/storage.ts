// Local-first storage. Everything Anima keeps stays in the browser's own storage
// on this device. Nothing is sent to a server.

export const STORAGE_PREFIX = 'anima.v1.';

export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/** Reads a JSON value. Returns the fallback when the key is missing or unreadable. */
export function loadItem<T>(store: KeyValueStore, key: string, fallback: T): T {
  try {
    const raw = store.getItem(STORAGE_PREFIX + key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/** Writes a JSON value under the Anima key namespace. */
export function saveItem<T>(store: KeyValueStore, key: string, value: T): void {
  store.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
}

/** The real browser store, or null when running without one (for example in some tests). */
export function browserStore(): KeyValueStore | null {
  return typeof window !== 'undefined' && window.localStorage ? window.localStorage : null;
}
