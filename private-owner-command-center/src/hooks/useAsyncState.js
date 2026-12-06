import { useCallback, useEffect, useState } from 'react';

/**
 * Reusable hook for managing loading, empty, error, and data states.
 * Designed for seamless transition to live Node.js API calls in future phases.
 */
export function useAsyncState(fetcher, deps = []) {
  const [status, setStatus] = useState('loading'); // 'loading' | 'success' | 'error'
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const execute = useCallback(async () => {
    setStatus('loading');
    setError(null);
    try {
      const result = await fetcher();
      setData(result);
      setStatus('success');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unexpected error occurred.');
      setStatus('error');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    execute();
  }, [execute]);

  return {
    status,
    data,
    error,
    isLoading: status === 'loading',
    isError: status === 'error',
    retry: execute,
  };
}
