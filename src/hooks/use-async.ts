import { useCallback, useEffect, useRef, useState } from 'react';

import { logger } from '@/lib/logger';

type State<T> = { data: T | undefined; error: Error | undefined; loading: boolean };

/** Run an async function on mount / when deps change. Gives loading, error, data, reload. */
export function useAsync<T>(fn: () => Promise<T>, deps: unknown[] = []) {
  const [state, setState] = useState<State<T>>({ data: undefined, error: undefined, loading: true });
  const [refreshing, setRefreshing] = useState(false);
  const fnRef = useRef(fn);
  fnRef.current = fn;

  const run = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setState((s) => ({ ...s, loading: true, error: undefined }));
    try {
      const data = await fnRef.current();
      setState({ data, error: undefined, loading: false });
    } catch (error) {
      logger.error(error, { hook: 'useAsync' });
      setState((s) => ({ ...s, error: error as Error, loading: false }));
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { ...state, refreshing, reload: () => run(false), refresh: () => run(true) };
}
