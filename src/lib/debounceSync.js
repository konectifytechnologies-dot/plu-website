import { debounce } from "lodash";

const debounceMap = new Map();

export function debounceSync(key, callback, delay = 6000) {
  if (debounceMap.has(key)) {
    debounceMap.get(key).cancel();
  }

  const fn = debounce(callback, delay);
  debounceMap.set(key, fn);
  fn();
}