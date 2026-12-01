"use client";
import { useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import { cn } from "@/lib/cn";
import { Home } from "@/lib/messages";
import { Icon } from "./Icon";
import { SplitReveal } from "./SplitReveal";

const PINS = [
  "top-55 left-30 max-md:top-25",
  "top-72 left-52 max-md:top-40 max-md:left-46",
  "top-78 left-48 max-md:top-44 max-md:left-43",
  "top-85 left-30 max-md:top-50 max-md:left-28",
  "top-76 left-30 max-md:top-40 max-md:left-28",
  "top-5 left-9",
];

/** ≤1120px "What's around": a flat map with tappable dots and a swipeable carousel of location cards. */
export function AroundTablet() {
  const t = Home.Around;
  const locations = t.locations;
  const [active, setActive] = useState(0);
  const [ref, slider] = useKeenSlider<HTMLDivElement>({
    slides: { perView: 1 },
    loop: true,
    breakpoints: { "(max-width: 600px)": { slides: { perView: 1.1 } } },
    defaultAnimation: { duration: 700 },
    slideChanged: (s) => setActive(s.track.details.rel),
  });

  return (
    <div className="hidden w-full max-lg:block">
      <SplitReveal as="p" className="kicker mt-10 text-center uppercase">{t.whatsAround}</SplitReveal>
      <div className="relative overflow-clip max-md:h-90">
        <img src="/home/around/map-t.webp" alt="Map tablet" loading="lazy" decoding="async" className="w-full max-md:translate-x-30 max-md:scale-150" />
        <div className="absolute inset-0 h-full w-full">
          {PINS.map((pos, i) => (
            <button
              key={i}
              aria-label={locations[i].name}
              className={cn("bg-sand absolute z-10 -translate-1/2 rounded-full transition-all", pos, active === i ? "h-10 w-10 max-md:h-7.5 max-md:w-7.5" : "h-5 w-5 max-md:h-4 max-md:w-4")}
              onClick={() => { setActive(i); slider.current?.moveToIdx(i); }}
            >
              <div className={cn("absolute top-1/2 left-1/2 z-10 -translate-1/2 rounded-full transition-all", active === i ? "bg-pine-green h-5.5 w-5.5 max-md:h-4.5 max-md:w-4.5" : "bg-golden h-4.5 w-4.5 max-md:h-3.5 max-md:w-3.5")} />
            </button>
          ))}
          <img className="absolute top-55 left-40 block h-13 max-md:top-24 max-md:left-35" src="/icons/arbor-pin.svg" alt="Arbor pin" />
        </div>
        <div className="from-vanilla absolute bottom-0 left-0 z-2 h-20 w-full bg-linear-to-t from-25%" />
        <div className="from-vanilla absolute top-0 left-0 z-2 h-20 w-full bg-linear-to-b from-25%" />
      </div>
      <div ref={ref} className="keen-slider">
        <div className="absolute top-60 right-9 z-1 flex w-[calc(100%/3-2.5rem)] -translate-y-full justify-between max-md:hidden">
          <button aria-label="Previous" className="border-cream-dark rounded-full border p-5" onClick={() => slider.current?.prev()}>
            <Icon name="arrow_right" className="text-cream-dark h-6 w-6 rotate-180" />
          </button>
          <button aria-label="Next" className="border-cream-dark rounded-full border p-5" onClick={() => slider.current?.next()}>
            <Icon name="arrow_right" className="text-cream-dark h-6 w-6" />
          </button>
        </div>
        {locations.map((l, i) => (
          <div key={l.name} className={cn("keen-slider__slide px-9 transition-opacity duration-700 max-md:px-3", i === active ? "opacity-100" : "opacity-0 max-md:opacity-100")}>
            <div className="border-b-cream-dark w-full border-b pb-5 max-md:border-none">
              <img src={l.image} alt={l.name} loading="lazy" decoding="async" className="h-60 w-2/3 rounded-2xl object-cover max-md:h-40 max-md:w-full" />
            </div>
            <div className="flex items-start gap-5 pt-6 max-md:flex-wrap max-md:gap-3">
              <div className="w-1/2 max-md:w-full">
                <p className="heading-2 border-l-pine-green border-l-2 pl-6 transition-all max-md:border-l-0 max-md:pl-0">{i !== 5 ? l.name : "Airport N. Tesla"}</p>
                <div className="divide-golden/40 mt-3 flex divide-x">
                  {l.carDistance && <div className="paragraph flex items-center gap-2 pr-4"><Icon name="car" className="text-golden h-10 w-10" /> {l.carDistance}</div>}
                  {l.walkDistance && <div className="paragraph flex items-center gap-2 pl-4"><Icon name="walk" className="text-golden h-10 w-10" /> {l.walkDistance}</div>}
                </div>
              </div>
              <div className="w-1/2 max-md:w-full"><p className="paragraph">{l.description}</p></div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 hidden items-center justify-center gap-5 max-md:flex">
        <div className="bg-cream-dark relative h-px w-35">
          <div className="bg-dark-grey absolute inset-0 h-full transition-all" style={{ width: `${((active + 1) / locations.length) * 100}%` }} />
        </div>
        <p className="paragraph">0{active + 1}</p>
      </div>
    </div>
  );
}
