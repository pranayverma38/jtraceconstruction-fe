"use client";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Home } from "@/lib/messages";
import { useScope } from "@/lib/useScope";
import { useDelayedValue } from "@/lib/useDelayedValue";
import { useViewport } from "@/lib/useViewport";
import { Icon } from "./Icon";
import { Button } from "./Button";
import { NavLink } from "./NavLink";
import { SplitReveal } from "./SplitReveal";
import {
  AmenitiesOptionsDesktop,
  AmenityImage,
  BusinessSpacesOptionsDesktop,
  ResidenceGallery,
  ResidenceItem,
  ResidenceOptionsDesktop,
} from "./OptionSections";

/* ------------------------------------------------------------------ */
/* Collapsible "dropdown" list used by the tablet and mobile variants:  */
/* only the active row is visible until the caret is tapped.            */
/* ------------------------------------------------------------------ */
function DropdownList({
  count,
  active,
  open,
  setOpen,
  onSelect,
  caretClass,
  listClass,
  renderItem,
  label,
}: {
  count: number;
  active: number;
  open: boolean;
  setOpen: (fn: (o: boolean) => boolean) => void;
  onSelect: (i: number) => void;
  caretClass: string;
  listClass: string;
  renderItem: (i: number, isActive: boolean, select: () => void) => ReactNode;
  label: string;
}) {
  const list = useRef<HTMLDivElement>(null);
  const [m, setM] = useState({ closedHeight: 0, openHeight: 0, listOffset: 0 });
  useLayoutEffect(() => {
    const el = list.current;
    if (!el) return;
    const row = el.children[active] as HTMLElement | undefined;
    setM({ closedHeight: row?.offsetHeight ?? 0, openHeight: el.scrollHeight, listOffset: open ? 0 : (row?.offsetTop ?? 0) });
  }, [active, open]);

  const select = (i: number) => {
    const same = active === i;
    if (!open && same) setOpen(() => true);
    else {
      if (!(open && same)) onSelect(i);
      setOpen(() => false);
    }
  };

  return (
    <div className="relative">
      <button type="button" className={caretClass} onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={label}>
        <Icon name="carret_down" className={cn("h-2 w-4 transition-transform duration-500", open && "rotate-180")} />
      </button>
      <div className="overflow-hidden transition-[height] duration-500 ease-in-out" style={{ height: open ? m.openHeight : m.closedHeight }}>
        <div ref={list} className={cn("relative transition-transform duration-500 ease-in-out", listClass)} style={{ transform: `translateY(-${m.listOffset}px)` }}>
          {Array.from({ length: count }, (_, i) => (
            <div key={i}>{renderItem(i, active === i, () => select(i))}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* item rows (one per section theme) */
function BusinessItem({ name, isActive, onSelect }: { name: string; isActive: boolean; onSelect: () => void }) {
  return (
    <div className="group relative cursor-pointer overflow-hidden" onClick={onSelect}>
      <p className={cn("heading-2 text-cream group-hover:text-accent flex items-center gap-6 py-2 leading-none transition-all duration-500 max-md:hidden", isActive && "-translate-y-full")}>{name}</p>
      <p className={cn("heading-2 text-cream group-hover:text-accent hidden flex-col items-start py-4 pl-6 transition-all duration-500 max-md:flex", isActive && "-translate-y-full")}>{name}</p>
      <span className={cn("heading-2 text-accent absolute left-0 flex h-full w-full items-center gap-6 italic transition-all duration-500 max-lg:pl-4 max-md:flex-col max-md:items-start max-md:justify-center max-md:gap-1 max-md:pl-6", isActive ? "top-0 max-lg:top-1 max-md:top-0" : "top-full")}>
        {name}
        <span className="bg-accent absolute top-[40%] left-0 hidden h-[80%] w-0.5 -translate-y-1/2 max-lg:block max-md:top-1/2 max-md:h-[60%]" />
      </span>
    </div>
  );
}
function AmenityItem({ name, isActive, onSelect }: { name: string; isActive: boolean; onSelect: () => void }) {
  return (
    <div className="group relative cursor-pointer overflow-hidden" onClick={onSelect}>
      <p className={cn("heading-2 text-golden group-hover:text-pine-green py-2 leading-none transition-all duration-500 max-md:hidden", isActive && "-translate-y-full")}>{name}</p>
      <p className={cn("heading-2 text-golden group-hover:text-pine-green hidden flex-col items-start py-4 transition-all duration-500 max-md:flex max-md:pl-6", isActive && "-translate-y-full")}>{name}</p>
      <span className={cn("heading-2 text-pine-green absolute left-0 flex h-full w-full items-center gap-6 py-4 italic transition-all duration-500 max-lg:pl-4 max-md:flex-col max-md:items-start max-md:justify-center max-md:gap-1 max-md:pl-6", isActive ? "top-0 max-lg:top-1 max-md:top-0" : "top-full")}>
        {name}
        <span className="bg-pine-green absolute top-[40%] left-0 hidden h-[80%] w-0.5 -translate-y-1/2 max-lg:block max-md:top-1/2 max-md:h-[60%]" />
      </span>
    </div>
  );
}

const revealImageOnly = (g: gsap.core.Timeline | typeof import("gsap").gsap, trigger: string, image: string, zoom?: string, content?: string) => {
  const tl = (g as typeof import("gsap").gsap).timeline({ scrollTrigger: { trigger, start: "top 70%" } });
  tl.fromTo(image, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.inOut" }, 0);
  if (content) tl.fromTo(content, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.inOut" }, 0);
  if (zoom) tl.fromTo(zoom, { scale: 1.1 }, { scale: 1, duration: 1.2, ease: "power2.inOut" }, 0);
};

const rtypes = Home.ResidenceOptions;
const btypes = Home.BusinessSpacesOptions;
const atypes = Home.AmenitiesOptions;

/* ------------------------------ Residence ------------------------------ */
function ResidenceMobile() {
  const [selected, setSelected] = useState(0);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const ref = useScope<HTMLElement>((g) => revealImageOnly(g, ".residence-options-trigger", ".reveal-image", ".reveal-image-zoom"));
  const cur = rtypes.residenceTypes[active];
  return (
    <section ref={ref} id="ResidenceOptions" className="bg-sand">
      <div className="residence-options-trigger trigger relative flex min-h-auto items-stretch py-0">
        <div className="relative w-full">
          <div className="reveal-image relative z-0 w-full">
            <div className="reveal-image-zoom relative w-full">
              <ResidenceGallery activeIndex={selected} variant="mobile" onResidenceChange={setActive} />
            </div>
          </div>
          <div className="bg-sand absolute inset-x-0 bottom-0 z-10 flex flex-col">
            <div className="px-8 pt-4">
              <p className="kicker text-golden uppercase">{rtypes.tag}</p>
              <DropdownList
                count={rtypes.residenceTypes.length}
                active={selected}
                open={open}
                setOpen={setOpen}
                onSelect={(i) => { setSelected(i); setActive(i); }}
                label="Toggle residence types"
                caretClass="text-golden border-golden absolute top-4 right-0 z-2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-all duration-300"
                listClass="divide-cream-dark divide-y"
                renderItem={(i, isActive, select) => <ResidenceItem name={rtypes.residenceTypes[i].name} isActive={active === i} onSelect={select} />}
              />
            </div>
            <div className={cn("bg-sand mx-8 border-t py-4 pb-10 transition", open ? "border-t-cream-dark" : "border-t-transparent", selected === rtypes.residenceTypes.length - 1 && "border-t-cream-dark")}>
              <p className="flex items-center gap-5">
                <span className="paragraph text-golden">{cur.unitsAvailable} {rtypes.unitsAvailable}</span>
              </p>
              <div className="mt-6 flex">
                <NavLink href="/contact" className="block w-full">
                  <Button className="w-full">{rtypes.cta}<Icon name="arrow_right" className="h-2.25 w-6" /></Button>
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ResidenceTablet() {
  const [active, setActive] = useState(0);
  const delayed = useDelayedValue(active, 300);
  const [open, setOpen] = useState(false);
  const ref = useScope<HTMLElement>((g) => revealImageOnly(g, ".residence-options-trigger", ".reveal-image", ".reveal-image-zoom", ".reveal-content"));
  return (
    <section ref={ref} id="ResidenceOptions">
      <div className="residence-options-trigger trigger relative flex min-h-screen items-stretch py-20 max-xl:py-15">
        <div className="reveal-content wrapper pointer-events-none relative z-1 flex items-end justify-between">
          <div className="flex h-full w-full flex-col items-start justify-between gap-10">
            <div className="pointer-events-auto w-full">
              <div className="bg-sand relative w-full rounded-2xl px-8 py-4">
                <DropdownList
                  count={rtypes.residenceTypes.length}
                  active={active}
                  open={open}
                  setOpen={setOpen}
                  onSelect={setActive}
                  label="Toggle residence types"
                  caretClass="text-golden absolute top-10.5 right-0 z-2 flex cursor-pointer px-5"
                  listClass=""
                  renderItem={(i, isActive, select) => <ResidenceItem name={rtypes.residenceTypes[i].name} isActive={isActive} onSelect={select} />}
                />
              </div>
            </div>
            <div className="bg-sand pointer-events-auto relative min-h-[9.25rem] w-full rounded-2xl px-8 py-4">
              {rtypes.residenceTypes.map((r, i) => {
                const on = delayed === i;
                return (
                  <div key={r.name} className="absolute top-4 left-8 transition-opacity" style={{ opacity: +on, pointerEvents: on ? "auto" : "none", transitionDuration: "300ms", transitionDelay: on ? "300ms" : "0ms" }}>
                    <p className="kicker mb-4 uppercase">{r.name}</p>
                    <p className="flex items-center gap-5">
                      <span className="heading-2">{r.unitsAvailable}</span>
                      <span className="paragraph text-golden max-w-20">{rtypes.unitsAvailable}</span>
                    </p>
                  </div>
                );
              })}
              <div className="mt-22 flex w-full justify-end max-xl:mt-10">
                <NavLink href="/contact"><Button>{rtypes.cta}<Icon name="arrow_right" className="h-2.25 w-6" /></Button></NavLink>
              </div>
            </div>
          </div>
        </div>
        <div className="reveal-image absolute top-0 right-0 h-full w-full">
          <div className="reveal-image-zoom relative h-full w-full">
            <ResidenceGallery activeIndex={active} variant="tablet" onResidenceChange={setActive} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Business ------------------------------ */
const GRADIENT = "bg-[radial-gradient(at_right_bottom,#3E562E,#2F3A26)]";

function BusinessImage() {
  const ref = useScope<HTMLDivElement>((g) => {
    if (window.matchMedia("(max-width: 768px)").matches) return;
    g.set(".retail-spaces-parallax", { top: "-=10rem" });
    g.to(".retail-spaces-parallax", { top: "+=20rem", scrollTrigger: { trigger: ".retail-spaces-trigger", scrub: true } });
  });
  return (
    <div ref={ref} className="relative h-full w-full max-md:h-[calc(34rem+20.5rem)] max-md:pb-[20.5rem]">
      <div className="retail-spaces-trigger reveal-image-zoom relative h-full w-full overflow-hidden max-md:h-[34rem]">
        <img src="/home/business-options/business-options.webp" alt="Business spaces" loading="lazy" decoding="async" className="retail-spaces-parallax absolute top-1/2 left-0 h-[calc(100%+20rem)] w-full -translate-y-1/2 object-cover max-md:relative max-md:top-0 max-md:h-full max-md:translate-y-0" />
      </div>
    </div>
  );
}

function BusinessMobile() {
  const [active, setActive] = useState(0);
  const shown = useDelayedValue(active, 300);
  const [open, setOpen] = useState(false);
  const ref = useScope<HTMLElement>((g) => revealImageOnly(g, ".retail-spaces-trigger", ".retail-spaces-reveal-image"));
  const cur = btypes.businessSpaces[shown ?? active];
  return (
    <section ref={ref} id="BusinessSpacesOptions">
      <div className="retail-spaces-trigger trigger relative flex min-h-auto items-stretch py-0">
        <div className="relative w-full">
          <div className="retail-spaces-reveal-image relative z-0 w-full"><BusinessImage /></div>
          <div className={cn("absolute inset-x-0 bottom-0 z-10 flex flex-col", GRADIENT)}>
            <div className="px-8 pt-4">
              <p className="kicker text-cream uppercase">{btypes.heading}</p>
              <DropdownList
                count={btypes.businessSpaces.length}
                active={active}
                open={open}
                setOpen={setOpen}
                onSelect={setActive}
                label="Toggle business space types"
                caretClass="text-green border-green absolute top-4 right-0 z-2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-all duration-300"
                listClass="divide-green divide-y"
                renderItem={(i, isActive, select) => <BusinessItem name={btypes.businessSpaces[i].name} isActive={isActive} onSelect={select} />}
              />
            </div>
            <div className={cn("mx-8 border-t py-4 pb-10", open ? "border-t-green" : "border-t-transparent", active === btypes.businessSpaces.length - 1 && "border-t-green")}>
              <p className="paragraph text-cream mb-4">{cur?.unitsAvailable} {btypes.officeSpaces}</p>
              <p className="paragraph text-cream mb-6">{cur?.description}</p>
              <a href="#BusinessSpaces" className="block w-full">
                <Button variant="darkOutline" className="w-full">{btypes.cta} <Icon name="arrow_right" className="h-2.25 w-6" /></Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BusinessTablet() {
  const [active, setActive] = useState(0);
  const delayed = useDelayedValue(active, 300);
  const [open, setOpen] = useState(false);
  const ref = useScope<HTMLElement>((g) => revealImageOnly(g, ".retail-spaces-trigger", ".retail-spaces-reveal-image", ".reveal-image-zoom", ".retail-spaces-reveal-content"));
  return (
    <section ref={ref} id="BusinessSpacesOptions">
      <div className="retail-spaces-trigger trigger relative flex min-h-screen items-stretch">
        <div className="retail-spaces-reveal-image absolute top-0 left-0 z-0 h-full w-full"><BusinessImage /></div>
        <div className="retail-spaces-reveal-content wrapper pointer-events-none relative z-1 flex items-end justify-end px-10 py-0">
          <div className="pointer-events-auto relative flex h-full w-full flex-col items-start justify-between gap-10 py-20 max-xl:py-15">
            <div className="w-full">
              <div className={cn("relative w-full rounded-2xl px-8 py-4", GRADIENT)}>
                <DropdownList
                  count={btypes.businessSpaces.length}
                  active={active}
                  open={open}
                  setOpen={setOpen}
                  onSelect={setActive}
                  label="Toggle business space types"
                  caretClass="text-accent absolute top-10.5 right-0 z-2 flex cursor-pointer px-5"
                  listClass=""
                  renderItem={(i, isActive, select) => <BusinessItem name={btypes.businessSpaces[i].name} isActive={isActive} onSelect={select} />}
                />
              </div>
            </div>
            <div className={cn("pointer-events-auto relative min-h-[17.25rem] w-full rounded-2xl px-8 py-4", GRADIENT)}>
              {btypes.businessSpaces.map((s, i) => {
                const on = delayed === i;
                return (
                  <div key={s.name} className="absolute top-4 left-8 transition-opacity" style={{ opacity: +on, pointerEvents: on ? "auto" : "none", transitionDuration: "300ms", transitionDelay: on ? "300ms" : "0ms" }}>
                    <p className="kicker text-accent mb-4 uppercase">{s.name}</p>
                    <p className="heading-2 text-cream flex items-center gap-5">
                      {s.unitsAvailable} <span className="-mt-3 inline-block w-50 font-sans text-base leading-[1.2em] font-normal">{btypes.officeSpaces}</span>
                    </p>
                    <p className="paragraph text-cream mt-4 w-3/5">{s.description}</p>
                  </div>
                );
              })}
              <div className="mt-16 flex min-h-[10rem] items-end pt-0">
                <a href="#BusinessSpaces" className="absolute right-8 bottom-4"><Button variant="darkOutline">{btypes.cta}<Icon name="arrow_right" className="h-2.25 w-6" /></Button></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Amenities ------------------------------ */
function AmenityImages({ active }: { active: number }) {
  return (
    <div className="relative w-full max-md:h-[calc(34rem+21.5rem)] max-md:pb-[21.5rem]">
      {atypes.amenitiesTypes.map((a, i) => (
        <AmenityImage key={i} images={a.images} isActive={active === i} />
      ))}
    </div>
  );
}

function AmenitiesMobile() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const ref = useScope<HTMLElement>((g) => revealImageOnly(g, ".amenities-options-trigger", ".amenities-options-reveal-image", ".reveal-image-zoom"));
  return (
    <section ref={ref} id="AmenitiesOptions" className="bg-sand">
      <div className="amenities-options-trigger trigger relative flex min-h-auto items-stretch py-0">
        <div className="relative w-full">
          <div className="amenities-options-reveal-image relative z-0 w-full">
            <div className="reveal-image-zoom relative w-full"><AmenityImages active={active} /></div>
          </div>
          <div className="bg-sand absolute inset-x-0 bottom-0 z-10 flex flex-col">
            <div className="-mb-px px-8 pt-4">
              <p className="kicker text-golden mb-4 uppercase">{atypes.heading}</p>
              <DropdownList
                count={atypes.amenitiesTypes.length}
                active={active}
                open={open}
                setOpen={setOpen}
                onSelect={setActive}
                label="Toggle amenity types"
                caretClass="text-golden border-golden absolute top-4 right-0 z-2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-all duration-300"
                listClass="divide-cream-dark divide-y"
                renderItem={(i, isActive, select) => <AmenityItem name={atypes.amenitiesTypes[i].name} isActive={isActive} onSelect={select} />}
              />
            </div>
            <div className={cn("bg-sand mx-8 border-t py-4 pb-10 transition", open ? "border-t-cream-dark" : "border-t-transparent", active === atypes.amenitiesTypes.length - 1 && "border-t-cream-dark")}>
              <p className="paragraph">{atypes.amenitiesTypes[active]?.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Tablet amenities: same pattern as the residence/business tablet layouts (full-bleed image + two floating cards). */
function AmenitiesTablet() {
  const [active, setActive] = useState(0);
  const delayed = useDelayedValue(active, 300);
  const [open, setOpen] = useState(false);
  const ref = useScope<HTMLElement>((g) => revealImageOnly(g, ".amenities-options-trigger", ".amenities-options-reveal-image", ".reveal-image-zoom", ".amenities-options-reveal-content"));
  return (
    <section ref={ref} id="AmenitiesOptions">
      <div className="amenities-options-trigger trigger relative flex min-h-screen items-stretch py-20 max-xl:py-15">
        <div className="amenities-options-reveal-content wrapper pointer-events-none relative z-1 flex items-end justify-between">
          <div className="flex h-full w-full flex-col items-start justify-between gap-10">
            <div className="pointer-events-auto w-full">
              <div className="bg-sand relative w-full rounded-2xl px-8 py-4">
                <DropdownList
                  count={atypes.amenitiesTypes.length}
                  active={active}
                  open={open}
                  setOpen={setOpen}
                  onSelect={setActive}
                  label="Toggle amenity types"
                  caretClass="text-golden absolute top-10.5 right-0 z-2 flex cursor-pointer px-5"
                  listClass=""
                  renderItem={(i, isActive, select) => <AmenityItem name={atypes.amenitiesTypes[i].name} isActive={isActive} onSelect={select} />}
                />
              </div>
            </div>
            <div className="bg-sand pointer-events-auto relative min-h-[11rem] w-full rounded-2xl px-8 py-4">
              {atypes.amenitiesTypes.map((a, i) => {
                const on = delayed === i;
                return (
                  <div key={i} className="absolute top-4 left-8 right-8 transition-opacity" style={{ opacity: +on, pointerEvents: on ? "auto" : "none", transitionDuration: "300ms", transitionDelay: on ? "300ms" : "0ms" }}>
                    <p className="kicker text-golden mb-4 uppercase">{a.name}</p>
                    <p className="paragraph max-w-xl">{a.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="amenities-options-reveal-image reveal-image absolute top-0 right-0 h-full w-full">
          <div className="reveal-image-zoom relative h-full w-full"><AmenityImages active={active} /></div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ switchers ------------------------------ */
const placeholder = (id: string) => <section id={id} className="min-h-screen" aria-hidden />;

export function ResidenceOptions() {
  const v = useViewport();
  return v === null ? placeholder("ResidenceOptions") : v === "mobile" ? <ResidenceMobile /> : v === "tablet" ? <ResidenceTablet /> : <ResidenceOptionsDesktop />;
}
export function BusinessSpacesOptions() {
  const v = useViewport();
  return v === null ? placeholder("BusinessSpacesOptions") : v === "mobile" ? <BusinessMobile /> : v === "tablet" ? <BusinessTablet /> : <BusinessSpacesOptionsDesktop />;
}
export function AmenitiesOptions() {
  const v = useViewport();
  return v === null ? placeholder("AmenitiesOptions") : v === "mobile" ? <AmenitiesMobile /> : v === "tablet" ? <AmenitiesTablet /> : <AmenitiesOptionsDesktop />;
}

void SplitReveal;
