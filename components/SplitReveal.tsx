"use client";
import { createElement, useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

// Original wrapper (module 75220 over 74269): "heading" splits into chars, "paragraph" into words.
const KINDS = {
  heading: { mode: "chars" as const, vars: { x: "0rem", y: "2rem", opacity: 0, delay: 0.5 } },
  paragraph: { mode: "words" as const, vars: { y: "1rem", x: "0rem", opacity: 0 } },
};
const STAGGER = { chars: 0.025, words: 0.06 };

type Props = {
  as?: string;
  type?: keyof typeof KINDS;
  gsapVars?: gsap.TweenVars;
  triggerVars?: ScrollTrigger.Vars;
  className?: string;
  children: ReactNode;
};

export function SplitReveal({ as = "p", type = "heading", gsapVars = {}, triggerVars = {}, className, children }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const { mode, vars } = KINDS[type] ?? KINDS.heading;
      const split = new SplitText(el, {
        type: mode === "chars" ? "chars,words" : "words",
        linesClass: "line-wrap",
        wordsClass: "word-wrap",
      });
      const targets = mode === "chars" ? split.chars : split.words;
      gsap
        .timeline({ scrollTrigger: { trigger: el, toggleActions: "play none none none", ...triggerVars, start: "top bottom" } })
        .from(targets, { duration: 0.9, ease: "power3.out", stagger: STAGGER[mode], ...vars, ...gsapVars });
      return () => split.revert();
    },
    { scope: ref },
  );

  return createElement(as, { ref, className }, children);
}
