

import { useLocalStorage, useSessionStorage } from "@mantine/hooks";
import { useCallback } from "react";
import { useState } from "react";
import { nanoid } from "nanoid";


// Helpers
function setNestedValue(obj, path, value) {
  const keys = path.split(".");
  let current = obj;

  keys.slice(0, -1).forEach((key) => {
    if (!(key in current)) {
      current[key] = {}; 
    }
    current = current[key];
  });

  current[keys[keys.length - 1]] = value;
  return obj;
}

function getNestedValue(obj, path) {
  return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), obj);
}

// Default website data
const defaultWebsiteData = {
    data:{
        step:1,
        category:'',
        categoryid:null,
        websitename:'',
        version: '',
        appID:null,
        websiteType:'general',
        logo:null,
        logoData:null,
        about:''
    },
    pages:[
        {id:'HRnLBiClNEeLovfjmTpLGA', name:'Home', editable:false, type:'text'},
        {id:'XJf-HeECKEqPXXKYXynGBw', name:'About us', editable:true, type:'text'},
        {id:'LBJMQ2xUHkuOEXl0sL-vXw', name:'Our Services', editable:true, type:'text'},
        {id:'Wky1YvsgaESsVatQvg_nVQ', name:'Contact Us', editable:true, type:'text'}
    ],
    fonts:[
        {id:'nykKrtAhMk2LnFmlKCZtcA', font_name:'', for:'headers'},
        {id:'sBp-nVnqwEK-4sg8xAp7EA', font_name:'', for:'text'}
    ],
    brandColors:[],
     
};

// Single hook
export function useWebsiteData() {
  const [store, setStore, removeValue] = useSessionStorage({
    key: "website-data",
    defaultValue: defaultWebsiteData,
    //getInitialValueInEffect: false,
  });

  const [customColors, setCustomColors] = useState({
    primary: "",
    secondary: "",
    accent: "",
    neutral: "",
    highlight: "",
  });

  // Shallow merge
  const updateStore = useCallback(
    (updater) => {
      setStore((prev) => {
        const updates = typeof updater === "function" ? updater(prev) : updater;
        return { ...prev, ...updates };
      });
    },
    [setStore]
  );

  const setBrandPalette = (palette) => {
    setStore((prev) => ({
      ...prev,
      brandColors: palette, // completely replace the object
    }));
  };

  const setCustomBrandColors = (label) => {
    const newPalette = {
      id: nanoid(),
      label,
      colors: (Object.entries(customColors))
        .map(([variant, hex]) => ({
          id: nanoid(),
          color_variant: variant,
          hex_value: hex,
        })),
    };

    setStore((prev) => ({
      ...prev, // keep other state values
      brandColors: newPalette, // replace brandColors with custom palette
    }));
  };

  // Deep field update
  const updateField = useCallback(
    (path, value) => {
      setStore((prev) => {
        const next = structuredClone(prev);
        return setNestedValue(next, path, value);
      });
    },
    [setStore]
  );

  // Array helpers
  const pushToArray = useCallback(
    (path, item) => {
      setStore((prev) => {
        const next = structuredClone(prev);
        const arr = getNestedValue(next, path) || [];
        setNestedValue(next, path, [...arr, item]);
        return next;
      });
    },
    [setStore]
  );

  const removeFromArray = useCallback(
    (path, id) => {
      setStore((prev) => {
        const next = structuredClone(prev);
        const arr = getNestedValue(next, path) || [];
        setNestedValue(next, path, arr.filter((item) => item.id !== id));
        return next;
      });
    },
    [setStore]
  );

  // ✅ Update by id instead of index
  const updateArrayItem = useCallback(
    (path, id, updates) => {
      setStore((prev) => {
        const next = structuredClone(prev);
        const arr = getNestedValue(next, path) || [];
        const updatedArr = arr.map((item) =>
          item.id === id ? { ...item, ...updates } : item
        );
        setNestedValue(next, path, updatedArr);
        return next;
      });
    },
    [setStore]
  );

  const replaceStore = useCallback((newStore) => setStore(newStore), [setStore]);
  const resetStore = useCallback(() => setStore(defaultWebsiteData), [setStore]);

  return {
    store,
    updateStore,
    updateField,
    pushToArray,
    removeFromArray,
    updateArrayItem,
    replaceStore,
    resetStore,
    setBrandPalette,
    removeValue,
    customColors, 
    setCustomColors,
    setCustomBrandColors
  };
}
