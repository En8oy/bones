import { useCallback, useEffect, useState } from 'react';

import { storage } from '@/lib/storage';

/** useState that survives reloads. `hydrated` is false until the stored value is read. */
export function usePersistedState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    storage.get(key, initial).then((v) => {
      setValue(v);
      setHydrated(true);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const v = typeof next === 'function' ? (next as (p: T) => T)(prev) : next;
        storage.set(key, v);
        return v;
      });
    },
    [key],
  );

  return [value, set, hydrated] as const;
}
