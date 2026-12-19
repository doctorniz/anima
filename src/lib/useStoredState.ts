import { useCallback, useState } from 'react';
import { browserStore, loadItem, saveItem, type KeyValueStore } from './storage';

// Used when the browser has no localStorage. Data then lasts only for this page visit.
const memoryFallback: KeyValueStore & { data: Map<string, string> } = {
  data: new Map<string, string>(),
  getItem(key) {
    return this.data.has(key) ? (this.data.get(key) as string) : null;
  },
  setItem(key, value) {
    this.data.set(key, value);
  },
};

function activeStore(): KeyValueStore {
  return browserStore() ?? memoryFallback;
}

/** Like useState, but the value is kept on this device under `key`. */
export function useStoredState<T>(key: string, fallback: T): [T, (next: T) => void] {
  const [value, setValue] = useState<T>(() => loadItem(activeStore(), key, fallback));

  const update = useCallback(
    (next: T) => {
      setValue(next);
      saveItem(activeStore(), key, next);
    },
    [key],
  );

  return [value, update];
}
