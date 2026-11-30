"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { useScope } from "@/lib/useScope";
import { Home } from "@/lib/messages";
import { Icon } from "./Icon";
import { SplitReveal } from "./SplitReveal";

const AroundMap = dynamic(() => import("./AroundMap"), { ssr: false });

function MapStage({ hoveredIndex, onHoverChange, className = "" }: { hoveredIndex: number | null; onHoverChange: (i: number | null) => void; className?: string }) {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1121px)");
    const h = () => setWide(mq.matches);
    h();
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);
  const s = "calc(100% - 140px)";
  return (
    <div className={`absolute top-1/2 right-0 z-10 w-[70vw] -translate-y-1/2 overflow-hidden bg-inherit max-xl:w-[60vw] ${className}`} style={{ aspectRatio: "16 / 9", borderRadius: "1.25rem" }}>
      <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg" style={{ overflow: "visible", pointerEvents: "none", position: "absolute" }}>
        <defs>
          <filter id="feathered-mask-filter"><feGaussianBlur stdDeviation={24} /></filter>
          <mask id="feathered-mask">
            <rect x={70} y={70} width={s} height={s} rx={30} ry={30} fill="white" filter="url(#feathered-mask-filter)" />
          </mask>
        </defs>
      </svg>
      <div className="absolute inset-0" style={{ mask: "url(#feathered-mask)", WebkitMask: "url(#feathered-mask)" }}>
        {wide && <AroundMap hoveredIndex={hoveredIndex} onHoverChange={onHoverChange} />}
      </div>
    </div>
  );
}

export function Around() {
  const t = Home.Around;
  const [active, setActive] = useState<number | null>(null);
  const [bar, setBar] = useState({ top: 0, height: 0, visible: false });
  const items = useRef<(HTMLDivElement | null)[]>([]);

  const onHover = useCallback((i: number | null) => {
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
        {/* tablet / mobile: static map + location cards */}
        <div className="wrapper hidden max-lg:block">
          <SplitReveal as="p" className="kicker mb-8 uppercase">{t.whatsAround}</SplitReveal>
          <img src="/home/around/map-t.webp" alt="Map tablet" className="mb-10 w-full" />
          <div className="grid grid-cols-2 gap-8 max-md:grid-cols-1">
            {t.locations.map((l) => (
              <div key={l.name}>
                <img src={l.image} alt={l.name} className="mb-4 aspect-[1.44/1] w-full rounded-[1.25rem] object-cover" />
                <p className="heading-2 text-golden">{l.name}</p>
                <p className="paragraph mt-2">{[l.carDistance, l.walkDistance].filter(Boolean).join(" · ")}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
