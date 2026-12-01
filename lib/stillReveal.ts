"use client";
import { gsap, SplitText } from "./gsap";

/**
 * Port of the Stillform `textReveal01`: every `[data-reveal-01]` element is split into masked chars
 * that rise from `yPercent:110` (`expo.out`) — immediately, or once its section reaches 50 % of the viewport
 * when `data-scroll` is set. Returns a cleanup that reverts the splits.
 */
export function textReveal01(scope: ParentNode = document) {
  const selector = scope === document ? "[data-reveal-01]:not([data-reveal-local])" : "[data-reveal-01]";
  const els = [...scope.querySelectorAll<HTMLElement>(selector)];
  gsap.set(els, { visibility: "visible" });
  const splits = els.map((el) => {
    const scroll = el.hasAttribute("data-scroll");
    const trigger = el.closest("section") || el;
    return SplitText.create(el, {
      type: "chars, words, lines",
      mask: "chars",
      autoSplit: true,
      linesClass: "line",
      wordsClass: "word",
      charsClass: "char",
      onSplit(self) {
        const duration = parseFloat(el.dataset.duration ?? "");
        const stagger = parseFloat(el.dataset.stagger ?? "");
        const vars: gsap.TweenVars = {
          yPercent: 110,
          duration: Number.isNaN(duration) ? 1 : duration,
          stagger: Number.isNaN(stagger) ? 0.02 : stagger,
          immediateRender: true,
          ease: el.dataset.ease || "expo.out",
        };
        if (scroll) vars.scrollTrigger = { trigger, start: "clamp(top 50%)", once: true };
        return gsap.from(self.chars, vars);
      },
    });
  });
  return () => splits.forEach((s) => s.revert());
}

/** Port of the `[data-hover-reveal]` text-roll: label duplicated per char, rolls up on hover. */
export function hoverReveal(scope: ParentNode = document) {
  const cleanups: Array<() => void> = [];
  scope.querySelectorAll<HTMLElement>("[data-hover-reveal]").forEach((el) => {
    if (el.dataset.hoverRevealInitialized === "true") return;
    const label = el.textContent?.trim();
    if (!label) return;
    el.dataset.hoverRevealInitialized = "true";
    const track = document.createElement("span");
    track.className = "hover-reveal-track";
    track.setAttribute("aria-hidden", "true");
    const a = document.createElement("span");
    const b = document.createElement("span");
    a.className = b.className = "hover-reveal-line";
    a.textContent = b.textContent = label;
    track.append(a, b);
    el.textContent = "";
    el.appendChild(track);
    const sa = SplitText.create(a, { type: "chars", charsClass: "hover-reveal-char", aria: "none" });
    const sb = SplitText.create(b, { type: "chars", charsClass: "hover-reveal-char", aria: "none" });
    gsap.set(sa.chars, { yPercent: 0 });
    gsap.set(sb.chars, { yPercent: 110 });
    const enter = () => {
      gsap.to(sa.chars, { yPercent: -110, duration: 0.4, stagger: 0.02, ease: "power3.out", overwrite: "auto" });
      gsap.to(sb.chars, { yPercent: 0, duration: 0.4, stagger: 0.02, ease: "power3.out", overwrite: "auto" });
    };
    const leave = () => {
      gsap.to(sa.chars, { yPercent: 0, duration: 0.35, stagger: 0.015, ease: "power3.out", overwrite: "auto" });
      gsap.to(sb.chars, { yPercent: 110, duration: 0.35, stagger: 0.015, ease: "power3.out", overwrite: "auto" });
    };
    el.addEventListener("mouseenter", enter);
    el.addEventListener("mouseleave", leave);
    cleanups.push(() => {
      el.removeEventListener("mouseenter", enter);
      el.removeEventListener("mouseleave", leave);
      sa.revert();
      sb.revert();
      el.textContent = label;
      delete el.dataset.hoverRevealInitialized;
    });
  });
  return () => cleanups.forEach((c) => c());
}
