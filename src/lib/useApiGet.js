"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";

/**
 * Fetch a GET endpoint on mount/path change with cancellation and manual reload.
 */
export function useApiGet(path, params) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const paramsKey = params ? JSON.stringify(params) : "";

  const fetchNow = useCallback(
    async (overrideParams) => {
      const activeParams =
        overrideParams !== undefined
          ? overrideParams
          : paramsKey
            ? JSON.parse(paramsKey)
            : undefined;
      return api.get(path, activeParams);
    },
    [path, paramsKey]
  );

  useEffect(() => {
    let active = true;
    fetchNow()
      .then((res) => {
        if (active) {
          setData(res);
          setError(null);
        }
      })
      .catch((e) => {
        if (active) setError(e.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchNow]);

  const reload = useCallback(
    async (overrideParams) => {
      setLoading(true);
      setError(null);
      try {
        setData(await fetchNow(overrideParams));
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    },
    [fetchNow]
  );

  return { data, loading, error, reload };
}
