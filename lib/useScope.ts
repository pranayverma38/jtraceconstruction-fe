"use client";
import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "./gsap";

type Ctx = (g: typeof gsap, split: typeof SplitText) => void | (() => void);

/** Mirrors the original `useGSAP` wrapper: runs `fn` scoped to the returned ref. */
export function useScope<T extends HTMLElement = HTMLElement>(fn: Ctx, deps: unknown[] = []) {
  const ref = useRef<T>(null);
  useGSAP(() => fn(gsap, SplitText), { scope: ref, dependencies: deps });
  return ref;
}
