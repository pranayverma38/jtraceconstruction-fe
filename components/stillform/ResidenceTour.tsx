"use client";
import { useEffect, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { hoverReveal } from "@/lib/stillReveal";
import { Mask } from "./Mask";

const CONTROLS = [
  { keys: ["W", "A", "S", "D"], label: "Move" },
  { keys: ["E"], label: "Interact" },
  { keys: ["Q"], label: "Customize" },
];

function HandClick({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 13v-8.5a1.5 1.5 0 0 1 3 0v7.5" />
      <path d="M11 11.5v-2a1.5 1.5 0 0 1 3 0v2.5" />
      <path d="M14 10.5a1.5 1.5 0 0 1 3 0v1.5" />
      <path d="M17 11.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1 -6 6h-2h.208a6 6 0 0 1 -5.012 -2.7l-.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47" />
      <path d="M5 3l-1 -1" />
      <path d="M4 7h-1" />
      <path d="M14 3l1 -1" />
      <path d="M15 6h1" />
    </svg>
  );
}

/** "Step inside." — pinned image card that expands to full-bleed, then the copy, CTA and a tap-hint animate in. */
export function ResidenceTour({ href = "#" }: { href?: string }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const stage = root.querySelector(".tour-stage");
      const box = root.querySelector(".tour-box");
      const inner = root.querySelector(".tour-inner");
      const pieces = gsap.utils.toArray(".tour-piece", root);
      const fade = root.querySelector(".tour-fade");
      const hint = root.querySelector(".tour-hint");
      const ring = root.querySelector(".tour-hint-ring");
      const icon = root.querySelector(".tour-hint-icon");
      gsap.set(pieces, { yPercent: 110 });
      gsap.set(fade, { opacity: 0, y: 16 });
      gsap.set(hint, { opacity: 0, scale: 0.6 });
      const mm = gsap.matchMedia();
      mm.add({ desktop: "(min-width: 1024px)", mobile: "(max-width: 1023px)" }, (ctx) => {
        const r = ctx.conditions?.desktop ? { left: 19, top: 14, width: 62, height: 72 } : { left: 4, top: 12, width: 92, height: 70 };
        gsap.set(box, { left: `${r.left}%`, top: `${r.top}%`, width: `${r.width}%`, height: `${r.height}%`, borderRadius: 28 });
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: stage, start: "top top", pin: true, anticipatePin: 1 } });
        tl.to(box, { left: "0%", top: "0%", width: "100%", height: "100%", borderRadius: 0, ease: "power2.inOut", duration: 1 }, 0).fromTo(inner, { scale: 1.2 }, { scale: 1, duration: 1 }, 0);
        tl.to(pieces, { yPercent: 0, ease: "power3.out", duration: 0.9, stagger: 0.08 }, 1);
        tl.to(fade, { opacity: 1, y: 0, ease: "power3.out", duration: 0.7 }, 1.45);
        tl.to(hint, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, 2.15)
          .to(icon, { y: -5, duration: 0.35, repeat: 5, yoyo: true, ease: "power1.inOut" }, 2.15)
          .fromTo(ring, { scale: 1, opacity: 0.6 }, { scale: 2, opacity: 0, duration: 0.7, repeat: 2, ease: "power1.out" }, 2.15)
          .to(hint, { opacity: 0, scale: 0.6, duration: 0.4, ease: "power2.in" }, 4.25);
        tl.to({}, { duration: 0.35 });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  useEffect(() => (ref.current ? hoverReveal(ref.current) : undefined), []);

  // the original routes to a separate /tour page (a three.js walkthrough) that isn't part of the homepage
  const enter = (e: React.MouseEvent) => {
    if (href === "#") e.preventDefault();
  };

  return (
    <section ref={ref} id="residence-02-tour" className="still-scope relative z-30 w-full bg-[#EDE6D6] text-white">
      <div className="tour-stage relative h-screen w-full overflow-hidden bg-[#EDE6D6]">
        <div className="tour-box absolute left-[4%] top-[12%] h-[70%] w-[92%] overflow-hidden rounded-[28px] desk:left-[19%] desk:top-[14%] desk:h-[72%] desk:w-[62%]" onClick={enter}>
          <img src="/stillform/images/apartment-tour.webp" alt="Residence 02 at golden hour, the living room glowing behind tall glass doors" className="tour-inner h-full w-full object-cover will-change-transform" />
          <div className="absolute top-8 inset-0 flex flex-col justify-between p-6 tab:p-10">
            <div className="flex items-start justify-between gap-6">
              <Mask>
                <p className="tour-piece text-xs uppercase tracking-[0.2em]">Explore Residence 02</p>
              </Mask>
              <div className="hidden desk:block">
                <Mask>
                  <ul className="tour-piece flex items-center gap-6 text-[10px] uppercase tracking-[0.18em]" aria-label="Walkthrough controls">
                    {CONTROLS.map((c) => (
                      <li key={c.label} className="flex items-center gap-2.5">
                        <span className="flex items-center gap-1">
                          {c.keys.map((k) => (
                            <kbd key={k} className="inline-flex h-7 min-w-7 items-center justify-center rounded-md border border-white/70 px-1.5 font-still-sans text-[11px] font-medium tracking-normal">{k}</kbd>
                          ))}
                        </span>
                        <span>{c.label}</span>
                      </li>
                    ))}
                  </ul>
                </Mask>
              </div>
            </div>
            <div className="flex flex-col gap-6 desk:flex-row desk:items-end desk:justify-between desk:gap-10">
              <h2 className="font-still-sans text-[clamp(44px,12vw,88px)] leading-[0.9] tracking-[-0.05em] desk:text-[7.5vw]">
                <Mask>
                  <span className="tour-piece block">Step inside.</span>
                </Mask>
              </h2>
              <div className="flex max-w-[448px] flex-col items-start gap-5">
                <Mask>
                  <p className="tour-piece text-xs leading-[1.5] tracking-[-0.01em] tab:text-sm">
                    Move beyond the photograph and experience the apartment from within. Explore its rooms, discover the details, and find your own way through the space.
                  </p>
                </Mask>
                <div className="relative">
                  <a
                    data-hover-reveal=""
                    href={href}
                    onClick={enter}
                    className="tour-fade inline-block rounded-full border border-white/70 px-6 py-3 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 hover:bg-white hover:text-[#2A2725] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    Enter Residence 02 →
                  </a>
                  <span aria-hidden="true" className="tour-hint pointer-events-none absolute right-4 top-4 flex h-9 w-9 items-center justify-center">
                    <span className="tour-hint-ring absolute inset-0 rounded-full bg-white/60" />
                    <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#2A2725] shadow-lg">
                      <HandClick className="tour-hint-icon text-xl" />
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
