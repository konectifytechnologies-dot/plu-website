// src/hooks/useUpdateQueryParams.js

import { useSearchParams, useLocation } from "react-router-dom";
import { queryParamsStore } from "@/stores/queryParamsStore";

export function useUpdateQueryParams() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  function updateQueryParams(updates) {
    const current = queryParamsStore.state;
   
    const nextState = {
      ...current,
      ...updates,
    };

    // ✅ Update store
    Object.assign(current, updates);

    // ✅ Build new query params
    const params = new URLSearchParams(searchParams);

    for (const [key, value] of Object.entries(nextState)) {
      if (value !== null && value !== undefined && value !== "") {
        params.set(key, value);
      } else {
        params.delete(key); // remove empty values
      }
    }

    // ✅ Update URL (no reload)
    setSearchParams(params, { replace: true });
  }

  return updateQueryParams;
}