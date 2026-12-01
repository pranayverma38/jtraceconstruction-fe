"use client";
import "keen-slider/keen-slider.min.css";
import { useEffect, useMemo, useRef, useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import { cn } from "@/lib/cn";
import { Home } from "@/lib/messages";
import { useScope } from "@/lib/useScope";
import { useDelayedValue } from "@/lib/useDelayedValue";
import { Icon } from "./Icon";
import { Button } from "./Button";
import { NavLink } from "./NavLink";
import { SplitReveal } from "./SplitReveal";

type Bar = { top: number; height: number; visible: boolean };
const hoverBar = (el: HTMLElement, extra = 0): Bar => {
  const h = el.offsetHeight;
  const bh = 0.8 * h;
  return { top: el.offsetTop + (h - bh) / 2 + extra, height: bh, visible: true };
};

export const arrowBtn =
  "border-cream-dark bg-pine-green/40 hover:border-golden hover:bg-sand group pointer-events-auto flex h-16 w-16 cursor-pointer items-center justify-center rounded-full border backdrop-blur-[0.375rem] transition";

/* ------------------------------ Residence options ------------------------------ */
const TYPES = Home.ResidenceOptions.residenceTypes;
const ALL_IMAGES = TYPES.flatMap((t) => t.images);
const STARTS = TYPES.reduce<number[]>((acc, _t, i) => (i === 0 ? [0] : [...acc, acc[i - 1] + TYPES[i - 1].images.length]), []);

export type Variant = "desktop" | "tablet" | "mobile";

export function ResidenceGallery({ activeIndex, onResidenceChange, variant = "desktop" }: { activeIndex: number; onResidenceChange: (i: number) => void; variant?: Variant }) {
  const programmatic = useRef(false);
  const mobile = variant === "mobile";
  const tablet = variant === "tablet";
  const start = STARTS[activeIndex] ?? 0;
  const [rel, setRel] = useState(0);
  const [type, setType] = useState(activeIndex);
  const [slider, instance] = useKeenSlider<HTMLDivElement>({
    loop: true,
    initial: start,
    slideChanged: (s) => {
      const r = s.track.details.rel;
      let idx = 0;
      for (let i = STARTS.length - 1; i >= 0; i--) if (r >= STARTS[i]) { idx = i; break; }
      setType(idx);
      setRel(r - (STARTS[idx] ?? 0));
      if (!programmatic.current) onResidenceChange(idx);
    },
  });

  useEffect(() => {
    setRel(0);
    if (!instance.current) return;
    programmatic.current = true;
    instance.current.moveToIdx(start, true);
    requestAnimationFrame(() => (programmatic.current = false));
  }, [start, instance]);

  const ref = useScope<HTMLDivElement>((g) => {
    if (mobile) return;
    g.to(".residence-gallery-sliderWrap", { y: "10%", scrollTrigger: { trigger: ".residence-gallery-parallaxWrap", scrub: true } });
  }, [variant]);

  const count = TYPES[type]?.images.length ?? 0;
  return (
    <div ref={ref} className={cn("relative w-full", mobile && "h-[calc(34rem+20.5rem)] pb-[20.5rem]", !mobile && "h-full")}>
      <div className={cn("residence-gallery-parallaxWrap relative w-full h-full", tablet && "h-screen")}>
        <div className={cn("absolute top-0 h-full", mobile && "left-0 w-full", tablet && "left-1/2 w-screen -translate-x-1/2", variant === "desktop" && "left-1/2 w-[55vw] -translate-x-1/2 max-xl:w-[50vw]")}>
          <div ref={slider} className={cn("residence-gallery-sliderWrap keen-slider h-full w-full", !mobile && "-translate-y-[10%] scale-120")}>
            {ALL_IMAGES.map((src, i) => (
              <div key={src} className="keen-slider__slide relative h-full w-full overflow-hidden">
                <img src={src} alt="" loading={i < 4 ? "eager" : "lazy"} decoding="async" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
          {!mobile && (
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-between px-6">
              <button type="button" onClick={() => instance.current?.prev()} aria-label="Previous image" className={arrowBtn}>
                <Icon name="arrow_down" className="text-cream-dark group-hover:text-golden h-6 w-2.25 rotate-90" />
              </button>
              <button type="button" onClick={() => instance.current?.next()} aria-label="Next image" className={arrowBtn}>
                <Icon name="arrow_down" className="text-cream-dark group-hover:text-golden h-6 w-2.25 -rotate-90" />
              </button>
            </div>
          )}
        </div>
      </div>
      {mobile && (
        <div className="bg-sand absolute bottom-[19.5rem] left-0 z-[5] flex h-10 w-full items-center justify-center">
          <div className="flex items-center gap-5">
            <div className="bg-cream-dark relative h-px w-35">
              <div style={{ width: `${count ? ((rel + 1) / count) * 100 : 0}%` }} className="bg-dark-grey absolute top-0 left-0 h-full transition-all" />
            </div>
            <span className="small">{rel + 1 < 10 ? `0${rel + 1}` : rel + 1}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function ResidenceItem({ name, isActive, onSelect, onHover }: { name: string; isActive: boolean; onSelect: () => void; onHover?: (e: React.MouseEvent<HTMLDivElement>) => void }) {
  return (
    <div className="group relative cursor-pointer overflow-hidden" onMouseEnter={onHover} onClick={onSelect}>
      <SplitReveal as="p" className={cn("heading-2 text-golden group-hover:text-pine-green flex items-center gap-6 pt-4 pb-2 leading-none transition-all duration-500 max-md:hidden", isActive && "-translate-y-full")}>{name} </SplitReveal>
      <p className={cn("heading-2 text-golden group-hover:text-pine-green hidden flex-col items-start py-4 transition-all duration-500 max-md:flex max-md:pl-6", isActive && "-translate-y-full")}>{name} </p>
      <span className={cn("heading-2 text-pine-green absolute left-0 flex h-full w-full items-center gap-6 italic transition-all duration-500 max-md:flex-col max-md:items-start max-md:justify-center max-md:gap-1 max-md:pt-4 max-md:pb-4", isActive ? "top-0 max-lg:top-4 max-lg:pl-4 max-md:top-0 max-md:pl-6" : "top-[120%]")}>
        {name}{" "}
        <span className="bg-pine-green absolute top-[40%] left-0 hidden h-[80%] w-0.5 -translate-y-1/2 max-lg:block max-md:top-1/2 max-md:h-[60%]" />
      </span>
    </div>
  );
}

export function ResidenceOptionsDesktop() {
  const t = Home.ResidenceOptions;
  const [target, setTarget] = useState(0);
  const [active, setActive] = useState(0);
  const delayed = useDelayedValue(active, 300);
  const [bar, setBar] = useState<Bar>({ top: 0, height: 0, visible: false });

  const ref = useScope<HTMLElement>((g) => {
    g.timeline({ scrollTrigger: { trigger: ".residence-options-trigger", start: "top 70%" } })
      .fromTo(".reveal-image", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.inOut" }, 0)
      .fromTo(".reveal-content", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.inOut" }, 0)
      .fromTo(".reveal-image-zoom", { scale: 1.1 }, { scale: 1, duration: 1.2, ease: "power2.inOut" }, 0);
  });

  return (
    <section ref={ref} id="ResidenceOptions">
      <div className="residence-options-trigger trigger relative flex min-h-screen items-stretch py-20 max-xl:py-15 max-lg:flex-col max-lg:gap-10">
        <div className="reveal-content wrapper relative flex items-end justify-between">
          <div className="flex h-full w-5/12 flex-col items-start justify-between gap-10 pr-20 max-xl:w-1/2 max-lg:w-full max-lg:pr-0">
            <div className="w-full">
              <div className="list relative" onMouseLeave={() => setBar((b) => ({ ...b, visible: false }))}>
                <div className="bg-pine-green pointer-events-none absolute top-0 -left-4 w-0.5 transition-all" style={{ height: `${bar.height}px`, transform: `translateY(${bar.top}px)`, opacity: +bar.visible }} />
                {t.residenceTypes.map((r, i) => (
                  <ResidenceItem
                    key={r.name}
                    name={r.name}
                    isActive={active === i}
                    onHover={(e) => { if (active !== i) setBar(hoverBar(e.currentTarget, -4)); }}
                    onSelect={() => { setTarget(i); setActive(i); }}
                  />
                ))}
              </div>
              <a href="#" className="link text-dark-grey mt-8 inline-block uppercase max-xl:mt-5">{t.viewAll}</a>
            </div>
            <div className="border-t-golden/40 relative w-full border-t">
              {t.residenceTypes.map((r, i) => {
                const on = delayed === i;
                return (
                  <div key={r.name} className="absolute top-8 left-0 transition-opacity max-xl:top-10" style={{ opacity: +on, pointerEvents: on ? "auto" : "none", transitionDuration: "300ms", transitionDelay: on ? "300ms" : "0ms" }}>
                    <p className="flex items-center gap-5">
                      <span className="heading-2">{r.unitsAvailable}</span>
                      <span className="paragraph text-golden inline-block max-w-20">{t.unitsAvailable}</span>
                    </p>
                  </div>
                );
              })}
              <div className="mt-22 flex w-full justify-end max-xl:mt-10">
                <NavLink href="/contact">
                  <Button>{t.cta}<Icon name="arrow_right" className="h-2.25 w-6" /></Button>
                </NavLink>
              </div>
            </div>
          </div>
        </div>
        <div className="reveal-image absolute top-0 right-0 h-full w-[55vw] max-xl:w-1/2 max-lg:relative max-lg:h-[70vh] max-lg:w-full">
          <div className="reveal-image-zoom relative h-full w-full">
            <ResidenceGallery activeIndex={target} onResidenceChange={setActive} />
          </div>
          <SplitReveal as="p" className="text-accent heading-1 absolute right-20 bottom-20 z-3 uppercase max-xl:hidden">{t.tag}</SplitReveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Business options ------------------------------ */
export function BusinessSpacesOptionsDesktop() {
  const t = Home.BusinessSpacesOptions;
  const [active, setActive] = useState(0);
  const delayed = useDelayedValue(active, 300);
  const [bar, setBar] = useState<Bar>({ top: 0, height: 0, visible: false });

  const ref = useScope<HTMLElement>((g) => {
    const mobile = window.matchMedia("(max-width: 768px)").matches;
    if (!mobile) {
      g.set(".retail-spaces-parallax", { top: "-=10rem" });
      g.to(".retail-spaces-parallax", { top: "+=20rem", scrollTrigger: { trigger: ".retail-spaces-trigger", scrub: true } });
    }
    g.timeline({ scrollTrigger: { trigger: ".retail-spaces-trigger", start: "top 70%" } })
      .fromTo(".retail-spaces-reveal-image", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.inOut" }, 0)
      .fromTo(".retail-spaces-reveal-content", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.inOut" }, 0)
      .fromTo(".reveal-image-zoom", { scale: 1.1 }, { scale: 1, duration: 1.2, ease: "power2.inOut" }, 0);
  });

  return (
    <section ref={ref} id="BusinessSpacesOptions">
      <div className="retail-spaces-trigger trigger relative flex min-h-screen items-stretch max-lg:flex-col">
        <div className="retail-spaces-reveal-image absolute top-0 left-0 z-0 h-full w-[55vw] max-xl:w-1/2 max-lg:relative max-lg:h-[70vh] max-lg:w-full">
          <div className="relative h-full w-full max-md:h-[calc(34rem+20.5rem)] max-md:pb-[20.5rem]">
            <div className="reveal-image-zoom relative h-full w-full overflow-hidden max-md:h-[34rem]">
              <img src="/home/business-options/business-options.webp" alt="Business spaces" loading="lazy" decoding="async" className="retail-spaces-parallax absolute top-1/2 left-0 h-[calc(100%+20rem)] w-full -translate-y-1/2 object-cover max-md:relative max-md:top-0 max-md:h-full max-md:translate-y-0" />
            </div>
          </div>
          <SplitReveal as="p" className="text-cream heading-1 absolute bottom-20 left-20 z-3 w-2/3 uppercase max-xl:hidden">{t.heading}</SplitReveal>
        </div>
        <div className="pointer-events-none absolute top-0 right-0 h-full w-[45vw] bg-[radial-gradient(at_right_bottom,#3E562E,#2F3A26)] max-xl:w-[50vw] max-lg:hidden" />
        <div className="retail-spaces-reveal-content wrapper relative flex items-end justify-end max-lg:bg-[radial-gradient(at_right_bottom,#3E562E,#2F3A26)]">
          <div className="relative z-1 flex h-full w-5/12 flex-col items-start justify-between gap-10 py-20 pl-10 max-xl:w-1/2 max-xl:py-15 max-lg:w-full max-lg:pl-0">
            <div className="w-full">
              <div className="list relative" onMouseLeave={() => setBar((b) => ({ ...b, visible: false }))}>
                <div className="bg-accent pointer-events-none absolute top-0 -left-4 w-0.5 transition-all" style={{ height: `${bar.height}px`, transform: `translateY(${bar.top}px)`, opacity: +bar.visible }} />
                {t.businessSpaces.map((s, i) => (
                  <div key={s.name} className="group relative cursor-pointer overflow-hidden" onMouseEnter={(e) => { if (active !== i) setBar(hoverBar(e.currentTarget)); }} onClick={() => setActive(i)}>
                    <SplitReveal as="p" className={cn("heading-2 text-cream group-hover:text-accent flex items-center gap-6 py-2 leading-none transition-all duration-500 max-md:hidden", active === i && "-translate-y-full")}>{s.name}</SplitReveal>
                    <span className={cn("heading-2 text-accent absolute left-0 flex h-full w-full items-center gap-6 italic transition-all duration-500 max-lg:pl-4", active === i ? "top-0 max-lg:top-1" : "top-full")}>{s.name}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative min-h-[16.25rem] w-full">
              {t.businessSpaces.map((s, i) => {
                const on = delayed === i;
                return (
                  <div key={`${s.name}-details`} className="absolute top-8 left-0 transition-opacity max-xl:top-10" style={{ opacity: +on, pointerEvents: on ? "auto" : "none", transitionDuration: "300ms", transitionDelay: on ? "300ms" : "0ms" }}>
                    <p className="heading-2 text-cream-dark text-[3rem]">{s.unitsAvailable} <span>{t.officeSpaces}</span></p>
                    <p className="paragraph text-cream mt-4 max-w-lg">{s.description}</p>
                  </div>
                );
              })}
              <div className="border-t-green mt-2 flex min-h-[20rem] items-end border-t pt-8 max-xl:min-h-[18rem]">
                <a href="#BusinessSpaces">
                  <Button variant="darkOutline">{t.cta}<Icon name="arrow_right" className="h-2.25 w-6" /></Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Amenities options ------------------------------ */
export function AmenityImage({ images, isActive }: { images: string[]; isActive: boolean }) {
  const ref = useScope<HTMLDivElement>((g) => {
    if (window.matchMedia("(max-width: 600px)").matches) return;
    g.to(".amenities-sliderWrap", { y: "10%", scrollTrigger: { trigger: ".amenities-parallaxWrap", scrub: true } });
  });
  return (
    <div
      ref={ref}
      className={cn("absolute top-0 h-screen overflow-hidden transition-[width] max-md:h-[calc(100%-21.5rem)] max-md:transition-none", isActive ? "right-auto left-0 z-2 w-full" : "pointer-events-none right-0 left-auto w-0 max-md:hidden")}
      style={{ zIndex: isActive ? 2 : 1 }}
    >
      <div className="amenities-parallaxWrap relative h-full w-full">
        <div className="absolute top-0 left-1/2 h-full w-[55vw] -translate-x-1/2 max-xl:w-[50vw] max-lg:w-screen max-md:left-0 max-md:translate-x-0">
          <div className="amenities-sliderWrap keen-slider pointer-events-none h-full w-full -translate-y-[10%] scale-120 max-md:translate-y-0 max-md:scale-100">
            {images.map((src) => (
              <div key={src} className="keen-slider__slide relative h-full w-full overflow-hidden">
                <img src={src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AmenitiesOptionsDesktop() {
  const t = Home.AmenitiesOptions;
  const [active, setActive] = useState<number | null>(0);
  const delayed = useDelayedValue(active, 300);
  const [bar, setBar] = useState<Bar>({ top: 0, height: 0, visible: false });
  const shown = useMemo(() => active ?? 0, [active]);
  void shown;

  const ref = useScope<HTMLElement>((g) => {
    g.timeline({ scrollTrigger: { trigger: ".amenities-options-trigger", start: "top 70%" } })
      .fromTo(".amenities-options-reveal-image", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.inOut" }, 0)
      .fromTo(".amenities-options-reveal-content", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.inOut" }, 0)
      .fromTo(".amenities-options-reveal-image .reveal-image-zoom", { scale: 1.1 }, { scale: 1, duration: 1.2, ease: "power2.inOut" }, 0);
  });

  return (
    <section ref={ref} id="AmenitiesOptions">
      <div className="amenities-options-trigger trigger relative flex min-h-screen items-stretch py-20 max-xl:py-15 max-lg:flex-col max-lg:gap-10">
        <div className="amenities-options-reveal-content wrapper relative flex items-end justify-between">
          <div className="flex h-full w-5/12 flex-col items-start justify-between gap-10 pr-20 max-xl:w-1/2 max-lg:w-full max-lg:pr-0">
            <div className="w-full">
              <div className="list relative" onMouseLeave={() => setBar((b) => ({ ...b, visible: false }))}>
                <div className="bg-pine-green pointer-events-none absolute top-0 -left-4 w-0.5 transition-all" style={{ height: `${bar.height}px`, transform: `translateY(${bar.top}px)`, opacity: +bar.visible }} />
                {t.amenitiesTypes.map((a, i) => (
                  <div key={a.name} className="group relative cursor-pointer overflow-hidden" onMouseEnter={(e) => { if (active !== i) setBar(hoverBar(e.currentTarget)); }} onClick={() => setActive((c) => (c === i ? null : i))}>
                    <SplitReveal as="p" className={cn("heading-2 text-golden group-hover:text-pine-green py-2 leading-none transition-all duration-500 max-md:hidden", active === i && "-translate-y-full")}>{a.name}</SplitReveal>
                    <span className={cn("heading-2 text-pine-green absolute left-0 flex h-full w-full items-center gap-6 py-4 italic transition-all duration-500 max-lg:pl-4", active === i ? "top-0 max-lg:top-1" : "top-full")}>{a.name}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t-golden/40 relative min-h-35 w-full border-t pb-40">
              {t.amenitiesTypes.map((a, i) => {
                const on = delayed === i;
                return (
                  <div key={`${i}-details`} className="absolute top-8 left-0 transition-opacity max-xl:top-10" style={{ opacity: +on, pointerEvents: on ? "auto" : "none", transitionDuration: "300ms", transitionDelay: on ? "300ms" : "0ms" }}>
                    <p className="kicker text-golden mb-4 uppercase">{a.name}</p>
                    <p className="paragraph max-w-xl">{a.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="amenities-options-reveal-image reveal-image absolute top-0 right-0 h-full w-[55vw] max-xl:w-1/2 max-lg:relative max-lg:h-[70vh] max-lg:w-full">
          <div className="reveal-image-zoom relative h-full w-full">
            <div className="relative w-full max-md:h-[calc(34rem+21.5rem)] max-md:pb-[21.5rem]">
              {t.amenitiesTypes.map((a, i) => (
                <AmenityImage key={i} images={a.images} isActive={active === i} />
              ))}
            </div>
          </div>
          <SplitReveal as="p" className="text-sand heading-1 absolute right-20 bottom-20 z-3 uppercase max-xl:hidden">{t.heading}</SplitReveal>
        </div>
      </div>
    </section>
  );
}
