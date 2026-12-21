// src/components/QueryParamsSyncer.jsx

import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { subscribe } from "valtio";
import { queryParamsStore } from "@/stores/queryParamsStore";

export function QueryParamsSyncer() {
  const [searchParams, setSearchParams] = useSearchParams();

  // 🔁 Sync URL → store
  useEffect(() => {
    const current = queryParamsStore.state;
    const updates = {};

    for (const key of Object.keys(current)) {
      const value = searchParams.get(key);
      updates[key] = value ?? null;
    }

    Object.assign(current, updates);
  }, [searchParams]);

  // 🔁 Sync store → URL
  useEffect(() => {
    const unsubscribe = subscribe(queryParamsStore, () => {
      const state = queryParamsStore.state;

      const params = new URLSearchParams();

      for (const key of Object.keys(state)) {
        const value = state[key];
        if (value !== null && value !== undefined && value !== "") {
          params.set(key, value);
        }
      }

      setSearchParams(params, { replace: true });
    });

    return () => unsubscribe();
  }, [setSearchParams]);

  return null;
}