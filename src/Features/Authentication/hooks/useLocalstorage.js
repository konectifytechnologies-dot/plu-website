"use client";

import { useLocalStorage } from "@mantine/hooks";
import { useCallback } from "react";

export function useLocalstorageData(key, defaultValue) {
  // Mantine localStorage hook
  const [store, setStore] = useLocalStorage({
    key,
    defaultValue,
    getInitialValueInEffect: false, // initialize synchronously
  });

  // Update partially
  const updateStore = useCallback(
    (updater) => {
      setStore((prev) => {
        const updates = typeof updater === "function" ? updater(prev) : updater;
        return { ...prev, ...updates };
      });
    },
    [setStore]
  );

  // Replace the entire store
  const replaceStore = useCallback(
    (newStore) => {
      setStore(newStore);
    },
    [setStore]
  );

  // Reset to default
  const resetStore = useCallback(() => {
    setStore(defaultValue);
  }, [setStore, defaultValue]);

  return {
    store,
    updateStore,
    replaceStore,
    resetStore,
  };
}
