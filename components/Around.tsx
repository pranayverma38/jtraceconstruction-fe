"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { useScope } from "@/lib/useScope";
import { Home } from "@/lib/messages";
import { Icon } from "./Icon";
import { SplitReveal } from "./SplitReveal";
import { AroundTablet } from "./AroundTablet";

const AroundMap = dynamic(() => import("./AroundMap"), { ssr: false });

export type ActiveLocation = number | "office" | null;

function MapStage({ hoveredIndex, onHoverChange, className = "" }: { hoveredIndex: ActiveLocation; onHoverChange: (i: ActiveLocation) => void; className?: string }) {
  const [wide, setWide] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [near, setNear] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const leave = () => setLeaving(true);
    window.addEventListener("site:leave", leave);
    return () => window.removeEventListener("site:leave", leave);
  }, []);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1121px)");
    const h = () => setWide(mq.matches);
    h();
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);
  // Defer fetching/mounting the Three.js map scene until the section is actually
  // about to scroll into view, instead of loading it eagerly on homepage mount.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "600px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const s = "calc(100% - 140px)";
  return (
    <div ref={stageRef} className={`absolute top-1/2 right-0 z-10 w-[70vw] -translate-y-1/2 overflow-hidden bg-inherit max-xl:w-[60vw] ${className}`} style={{ aspectRatio: "16 / 9", borderRadius: "1.25rem" }}>
      <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg" style={{ overflow: "visible", pointerEvents: "none", position: "absolute" }}>
        <defs>
          <filter id="feathered-mask-filter"><feGaussianBlur stdDeviation={24} /></filter>
          <mask id="feathered-mask">
            <rect x={70} y={70} width={s} height={s} rx={30} ry={30} fill="white" filter="url(#feathered-mask-filter)" />
          </mask>
        </defs>
      </svg>
      <div className="absolute inset-0" style={{ mask: "url(#feathered-mask)", WebkitMask: "url(#feathered-mask)" }}>
        {wide && !leaving && near && <AroundMap hoveredIndex={hoveredIndex} onHoverChange={onHoverChange} />}
      </div>
      <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="xsmall text-golden/70 hover:text-golden pointer-events-auto absolute right-8 bottom-4 z-20 transition">Map data © OpenStreetMap contributors</a>
    </div>
  );
}

export function Around() {
  const t = Home.Around;
  const [active, setActive] = useState<ActiveLocation>(null);
  const [bar, setBar] = useState({ top: 0, height: 0, visible: false });
  const items = useRef<Partial<Record<number | "office", HTMLDivElement | null>>>({});

  const onHover = useCallback((i: ActiveLocation) => {
    if (i == null) {
      setBar((b) => ({ ...b, visible: false }));
      setActive(null);
      return;
    }
    const el = items.current[i];
    if (el) {
      const h = el.offsetHeight;
      const bh = 0.8 * h;
      setBar({ top: el.offsetTop + (h - bh) / 2, height: bh, visible: true });
    }
    setActive(i);
  }, []);

  const ref = useScope<HTMLElement>((g) => {
    g.timeline({ scrollTrigger: { trigger: ".trigger", start: "top 70%" } })
      .fromTo(".reveal-image", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.inOut" }, 0)
      .fromTo(".reveal-content", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.inOut" }, 0);
  });

  return (
    <section ref={ref} id="Around">
      <div className="trigger relative flex min-h-screen items-stretch pt-20 pb-30 max-xl:py-10 max-lg:pt-0 max-lg:pb-20 max-md:pb-10">
        <div className="reveal-content wrapper h-full max-lg:hidden">
          <div className="w-1/3 max-xl:w-5/12">
            <SplitReveal as="p" className="kicker uppercase">{t.whatsAround}</SplitReveal>
            <div className="list border-b-golden/40 relative border-b pt-12 pb-15" onMouseLeave={() => onHover(null)}>
              <div className="bg-pine-green pointer-events-none absolute top-0 -left-4 w-0.5 transition-all duration-300" style={{ height: `${bar.height}px`, transform: `translateY(${bar.top}px)`, opacity: +bar.visible }} />
              <div ref={(el) => { items.current.office = el; }} className="group relative cursor-default overflow-hidden" onMouseEnter={() => onHover("office")}>
                <SplitReveal as="p" className={`heading-2 text-golden pt-4 pb-4 leading-none transition group-hover:-translate-y-full ${active === "office" ? "-translate-y-full" : ""}`}>{t.office.title}</SplitReveal>
                <span className={`heading-2 absolute left-0 h-full w-full italic transition-all group-hover:top-4 ${active === "office" ? "top-4" : "top-[120%]"}`}>{t.office.title}</span>
              </div>
              {t.locations.map((l, i) => {
                const on = active === i;
                return (
                  <div key={l.name} ref={(el) => { items.current[i] = el; }} className="group relative cursor-default overflow-hidden" onMouseEnter={() => onHover(i)}>
                    <SplitReveal as="p" className={`heading-2 text-golden pt-4 pb-4 leading-none transition group-hover:-translate-y-full ${on ? "-translate-y-full" : ""}`}>{l.name}</SplitReveal>
                    <span className={`heading-2 absolute left-0 h-full w-full italic transition-all group-hover:top-4 ${on ? "top-4" : "top-[120%]"}`}>{l.name}</span>
                  </div>
                );
              })}
            </div>
            <div className="relative mt-8 min-h-[15rem]">
              <div className="absolute inset-0 transition-opacity" style={{ opacity: +(active === "office"), pointerEvents: active === "office" ? "auto" : "none", transitionDuration: "220ms", transitionDelay: active === "office" ? "40ms" : "0ms" }}>
                <p className="kicker mb-4 uppercase">{t.office.title}</p>
                <p className="paragraph text-pine-green/80">{t.office.displayAddress}</p>
                <p className="paragraph mt-4">{t.office.description}</p>
              </div>
              {t.locations.map((l, i) => (
                <div key={l.name} className="absolute inset-0 transition-opacity" style={{ opacity: +(active === i), pointerEvents: active === i ? "auto" : "none", transitionDuration: "220ms", transitionDelay: active === i ? "40ms" : "0ms" }}>
                  <p className="kicker mb-4 uppercase">{l.name}</p>
                  <div className="divide-golden/40 flex divide-x">
                    {l.carDistance && <div className="paragraph flex items-center gap-2 pr-4"><Icon name="car" className="text-golden h-10 w-10" /> {l.carDistance}</div>}
                    {l.walkDistance && <div className="paragraph flex items-center gap-2 pl-4"><Icon name="walk" className="text-golden h-10 w-10" /> {l.walkDistance}</div>}
                  </div>
                  <p className="paragraph mt-4">{l.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <MapStage hoveredIndex={active} onHoverChange={onHover} className="reveal-image max-lg:hidden" />
        <AroundTablet />
      </div>
    </section>
  );
}
