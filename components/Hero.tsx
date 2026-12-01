"use client";
import { useRef, useState } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { Icon } from "./Icon";
import { useLenis } from "./SmoothScroll";

/** Loader (0→100 % over 2 s) → hero video plays → "BELGRADE ARBOR" types in when the video ends. */
export function Hero({ src = "/home/hero.mp4", mobileSrc = "/home/hero-m.webm" }) {
  const video = useRef<HTMLVideoElement>(null);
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
      .to(textWrap.current, { opacity: 1, duration: 0.8, ease: "power2.out" }, 0)
      .to(split.chars, { opacity: 1, y: 0, duration: 0.9, stagger: 0.05, ease: "power2.out" }, 0);
  };

  return (
    <div ref={root} className="relative h-svh">
      <video ref={video} muted playsInline preload="none" onEnded={onEnded} className="block h-full w-full object-cover" />
      {loading && (
        <div className="loader text-golden bg-vanilla fixed inset-0 z-1000 flex flex-col items-center justify-center gap-10">
          <Icon name="logo_symbol" className="text-golden h-20 w-20" />
          <div className="bg-sand h-0.5 w-75 overflow-hidden rounded-full">
            <div className="bg-golden h-0.5 rounded-full" style={{ width: `${pct}%` }} />
          </div>
          <p className="heading-3 mt-4">{Math.round(pct)}%</p>
        </div>
      )}
      <div ref={textWrap} className="absolute inset-0 flex items-end justify-center bg-transparent py-20 opacity-0 max-md:py-10">
        <h1 ref={title} className="heading huge text-sand text-center text-[10.5vw] font-normal uppercase max-md:text-[17vw]">
          Belgrade Arbor
        </h1>
      </div>
    </div>
  );
}
