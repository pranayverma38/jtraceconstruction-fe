"use client";
import { useLayoutEffect, useState } from "react";

export type ViewportKind = "mobile" | "tablet" | "desktop";

/** Same breakpoints as the original: ≤600 mobile, 601–1120 tablet, >1120 desktop. `null` until measured. */
export function useViewport() {
  const [kind, setKind] = useState<ViewportKind | null>(null);
  useLayoutEffect(() => {
    const mobile = window.matchMedia("(max-width: 600px)");
    const tablet = window.matchMedia("(min-width: 601px) and (max-width: 1120px)");
    const update = () => setKind(mobile.matches ? "mobile" : tablet.matches ? "tablet" : "desktop");
    update();
    mobile.addEventListener("change", update);
    tablet.addEventListener("change", update);
    return () => {
      mobile.removeEventListener("change", update);
      tablet.removeEventListener("change", update);
    };
  }, []);
  return kind;
}
