"use client";
import { useRef, useState } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { Icon } from "./Icon";
import { useLenis } from "./SmoothScroll";

/** Loader (0→100 % over 2 s) → hero video plays → "JTRACE CONSTRUCTION" types in when the video ends. */
export function Hero({ src = "/home/hero2.mp4", mobileSrc = "/home/hero2.mp4" }) {
  const video = useRef<HTMLVideoElement>(null);
  const shadow = useRef<HTMLDivElement>(null);
  const textWrap = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const lenisRef = useLenis();
  const [loading, setLoading] = useState(true);
  const [pct, setPct] = useState(0);

  useGSAP(
    () => {
      const v = video.current!;
      lenisRef.current?.stop();
      v.src = window.matchMedia("(max-width: 600px)").matches && mobileSrc ? mobileSrc : src;
      v.load();
      const counter = { value: 0 };
      gsap.to(counter, {
        value: 100,
        duration: 2,
        ease: "power1.inOut",
        onUpdate: () => setPct(counter.value),
        onComplete: () => {
          setPct(100);
          gsap.to(".loader", {
            opacity: 0,
            duration: 0.5,
            ease: "power2.out",
            onComplete: () => {
              setLoading(false);
              v.play().catch(() => {});
              lenisRef.current?.start();
              // arriving from another page via "/#Section": jump to that section once the loader is gone
              const hash = window.location.hash;
              const target = hash ? document.querySelector(hash) : null;
              if (target) requestAnimationFrame(() => lenisRef.current?.scrollTo(target as HTMLElement, { immediate: true, force: true }));
            },
          });
        },
      });
    },
    { scope: root },
  );

  const onEnded = () => {
    const split = new SplitText(title.current!, { type: "chars" });
    gsap.set(split.chars, { opacity: 0, y: "2rem" });
    gsap
      .timeline()
      .to(shadow.current, { opacity: 1, duration: 1.6, ease: "power2.inOut" }, 0)
      .to(textWrap.current, { opacity: 1, duration: 0.9, ease: "power2.out" }, 0.85)
      .to(split.chars, { opacity: 1, y: 0, duration: 1, stagger: 0.05, ease: "power2.out" }, 1);
  };

  return (
    <div ref={root} className="relative h-svh">
      <video ref={video} muted playsInline preload="none" onEnded={onEnded} className="block h-full w-full object-cover" />
      <div
        ref={shadow}
        className="pointer-events-none absolute inset-0 opacity-0"
        style={{ background: "linear-gradient(to top, rgba(0, 0, 0, 0.82), rgba(0, 0, 0, 0.42) 45%, rgba(0, 0, 0, 0.12) 100%)" }}
      />
      {loading && (
        <div className="loader text-golden bg-vanilla fixed inset-0 z-1000 flex flex-col items-center justify-center gap-10">
          <Icon name="logo_symbol" className="text-golden h-20 w-20" />
          <div className="bg-sand h-0.5 w-75 overflow-hidden rounded-full">
            <div className="bg-golden h-0.5 rounded-full" style={{ width: `${pct}%` }} />
          </div>
          <p className="heading-3 mt-4">{Math.round(pct)}%</p>
        </div>
      )}
      <div ref={textWrap} className="absolute inset-0 z-10 flex items-end justify-center bg-transparent px-4 py-20 opacity-0 md:px-10 lg:px-14 max-md:py-10">
        <h1 ref={title} className="heading huge text-sand text-center text-[7.8vw] leading-[0.92] font-normal uppercase whitespace-nowrap max-md:text-[12vw] max-md:leading-[0.95] max-md:whitespace-normal">
          <span className="block whitespace-nowrap md:inline">JTRACE</span>
          <span className="block whitespace-nowrap md:inline md:ml-[0.28em]">Construction</span>
        </h1>
      </div>
    </div>
  );
}
