import { useEffect, useState } from "react";

/** Original `useDelayedValue`: when the value changes, drops to null first, then adopts the new one after `delay`. */
export function useDelayedValue<T>(value: T, delay = 300) {
  const [shown, setShown] = useState<T | null>(null);
  useEffect(() => {
    if (value === shown) return;
    if (shown === null) return void setShown(value);
    setShown(null);
    const id = setTimeout(() => setShown(value), delay);
    return () => clearTimeout(id);
  }, [value, shown, delay]);
  return shown;
}
