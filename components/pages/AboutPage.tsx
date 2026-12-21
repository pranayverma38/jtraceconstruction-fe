"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { useScope } from "@/lib/useScope";
import { cn } from "@/lib/cn";
import { M } from "@/lib/messages";
import { Button } from "@/components/Button";
import { ContactDetails } from "@/components/ContactDetails";
import { Icon } from "@/components/Icon";
import { NavLink } from "@/components/NavLink";
import { SplitReveal } from "@/components/SplitReveal";
import { Footer } from "@/components/Footer";

const A = M.AboutInvestor;
const PROJECTS = A.Projects.projects;

/* ---------------------------------- Hero ---------------------------------- */
function Hero() {
  const t = A.Hero;
  const ref = useScope<HTMLElement>((g) => {
    ScrollTrigger.refresh();
    const id = setTimeout(() => {
      g.timeline({ scrollTrigger: { trigger: ".trigger", start: "top top", end: "bottom top", scrub: true } }).to(".background", { top: "+=20rem", ease: "power1.inOut" });
    }, 500);
    g.timeline({ repeat: -1, ease: "power2.inOut", duration: 0.8 }).fromTo(".arrow-icon", { y: "-0.5rem", opacity: 0 }, { y: 0, opacity: 1 }).to(".arrow-icon", { y: "0.5rem", opacity: 0 });
    return () => clearTimeout(id);
  });
  return (
    <section ref={ref} id="Hero" className="flex min-h-screen items-stretch overflow-clip bg-fixed">
      <div className="trigger relative w-full">
        <img src="/about-the-investor/about-hero.webp" alt="About the Investor" loading="eager" className="background absolute -top-80 h-[calc(100vh+20rem)] min-h-270 w-full object-cover object-center max-lg:-top-10 max-lg:object-[75%_0%] max-md:object-[70%_50%]" />
        <div className="wrapper relative z-1 flex h-full flex-col justify-center pt-50 pb-20 max-xl:pt-30 max-lg:justify-between max-lg:pb-40 max-md:justify-start max-md:gap-20">
          <div className="w-3/4 max-2xl:w-11/12 max-lg:w-full">
            <SplitReveal as="h1" className="text-cream-dark hero mb-15 uppercase max-md:mb-0 max-md:text-[2.7rem]">{t.heading}</SplitReveal>
          </div>
          <div className="flex w-5/12 justify-center max-lg:w-full">
            <div className="flex flex-col items-center max-xl:items-end max-lg:items-start">
              <div className="w-3/5 max-xl:w-4/5 max-lg:w-2/3 max-md:w-full">
                <SplitReveal as="p" className="text-accent kicker mb-5 leading-none uppercase">{t.tag}</SplitReveal>
                <SplitReveal type="paragraph" as="p" className="paragraph text-vanilla">{t.paragraph}</SplitReveal>
                <NavLink href="/contact?tab=business" className="mt-10 inline-block max-md:w-full">
                  <Button variant="darkFill" className="max-md:w-full">{t.cta}<Icon name="arrow_right" className="h-2.25 w-6" /></Button>
                </NavLink>
              </div>
            </div>
          </div>
        </div>
        <div className="border-cream-dark absolute bottom-20 left-1/2 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full border max-md:bottom-15">
          <Icon name="arrow_down" className="text-cream-dark arrow-icon h-6 w-2.25" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------- Static1 / Static2 (masked images) ------------------------- */
function Static1() {
  const t = A.Static1;
  const ref = useScope<HTMLElement>((g, Split) => {
    const mobile = window.matchMedia("(max-width: 600px)").matches;
    const scrub = g.timeline({ scrollTrigger: { trigger: ".trigger", scrub: true } });
    const split = new Split(".animatedText", { type: "words" });
    g.fromTo(split.words, { opacity: 0, y: "1rem" }, { opacity: 1, y: "0", duration: 0.5, stagger: 0.05, ease: "power1.out", scrollTrigger: { trigger: ".trigger", start: "top 80%" } });
    g.fromTo(".images", { opacity: 0, scale: 1.1, filter: "blur(10px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.2, stagger: 0.7, ease: "power1.out", scrollTrigger: { trigger: ".trigger", start: "top 80%" } });
    if (!mobile) {
      g.set(".image1", { yPercent: -20 });
      g.set(".image2", { yPercent: -5 });
      scrub.to(".image1", { yPercent: "+=20" }).to(".image2", { yPercent: "+=10" }, "<");
    }
  });
  return (
    <section ref={ref} id="Static1" className="bg-sand">
      <div className="wrapper trigger flex min-h-svh gap-25 py-20 max-lg:flex-col max-lg:gap-0 max-lg:pb-0 max-md:py-10 max-md:pb-20">
        <div className="w-5/12 space-y-20 max-lg:w-full max-lg:space-y-10">
          <h2 className="animatedText text-golden heading-2">{t.heading}</h2>
          <p className="animatedText paragraph w-3/5 max-lg:w-2/3 max-md:w-full">{t.paragraph}</p>
        </div>
        <div className="flex w-1/2 items-start max-lg:w-full max-md:mt-30 max-md:flex-col-reverse">
          <div className="images mt-20 h-185 w-140 mask-[url('/about-the-investor/mask1.svg')] mask-contain mask-center mask-no-repeat max-lg:mt-0 max-md:h-110 max-md:w-85">
            <img src="/home/introduction/image1.webp" alt="About the Investor" width={1920} height={1080} className="image1 h-[120%] object-cover object-[70%_50%]" />
          </div>
          <div className="images -ml-10 h-140 w-104 mask-[url('/about-the-investor/mask2.svg')] mask-contain mask-center mask-no-repeat max-md:ml-0 max-md:h-105 max-md:w-75 max-md:self-end">
            <img src="/about-the-investor/image2.webp" alt="About the Investor" width={565} height={735} className="image2 h-[120%] object-cover object-[70%_50%]" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Static2() {
  const t = A.Static2;
  const ref = useScope<HTMLElement>((g, Split) => {
    const mobile = window.matchMedia("(max-width: 600px)").matches;
    const scrub = g.timeline({ scrollTrigger: { trigger: ".trigger", scrub: true } });
    const split = new Split(".animatedText", { type: "words" });
    g.fromTo(split.words, { opacity: 0, y: "1rem" }, { opacity: 1, y: "0", duration: 0.5, stagger: 0.05, ease: "power1.out", scrollTrigger: { trigger: ".trigger", start: "top 80%" } });
    g.fromTo(".image", { opacity: 0, scale: 1.1, filter: "blur(10px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.2, ease: "power1.out", scrollTrigger: { trigger: ".trigger", start: "top 80%" } });
    if (!mobile) {
      g.set(".image", { yPercent: -20 });
      scrub.to(".image", { yPercent: "+=20" });
    }
  });
  return (
    <section ref={ref} id="Static2" className="bg-navy max-md:border-green max-md:border-t">
      <div className="wrapper trigger flex min-h-screen items-center justify-between gap-5 py-20 max-lg:flex-col-reverse max-lg:py-10">
        <div className="flex w-5/12 self-end max-lg:-mt-30 max-lg:w-5/6 max-md:mt-10 max-md:w-full">
          <div className="images h-175 w-175 mask-[url('/about-the-investor/mask3.svg')] mask-contain mask-center mask-no-repeat max-md:h-85 max-md:w-85">
            <img src="/about-the-investor/desk.webp" alt="About the Investor" width={1230} height={970} className="image h-[120%] object-cover object-center" />
          </div>
        </div>
        <div className="w-1/2 space-y-20 max-lg:w-full max-lg:space-y-10">
          <h2 className="animatedText text-cream-dark heading-2 max-md:text-[2.25rem]">{t.heading}</h2>
          <div className="text-sand w-1/2 space-y-6 max-xl:w-2/3 max-md:w-full">
            <p className="animatedText paragraph">{t.description}</p>
            <p className="animatedText paragraph">{t.description2}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Projects (desktop) ------------------------------ */
function ProjectsDesktop() {
  const ref = useScope<HTMLElement>((g) => {
    const contents = g.utils.toArray<HTMLElement>(".content");
    const images = g.utils.toArray<HTMLElement>(".imageContainer");
    const nums = g.utils.toArray<HTMLElement>(".progress-num");
    g.set(contents, { opacity: 0, y: "1rem" });
    g.set(contents[0], { opacity: 1, y: "0" });
    g.set(images, { width: 0 });
    g.set(images[0], { width: "100%" });
    g.set(nums, { opacity: 0, y: "1rem" });
    g.set(nums[0], { opacity: 1, y: "0" });
    g.set(".progress", { width: "0%" });
    let cur = 0;
    g.timeline({
      scrollTrigger: {
        trigger: ".wrapper",
        start: "top top",
        pin: true,
        end: () => "+=" + 10 * window.innerHeight,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const next = Math.min(contents.length - 1, Math.floor(self.progress * contents.length));
          if (next === cur) return;
          const forward = next > cur;
          g.to(contents[cur], { opacity: 0, y: "1rem", duration: 0.8 });
          g.to(contents[next], { opacity: 1, y: "0", duration: 0.8 });
          const out = images[cur];
          const inn = images[next];
          if (forward) {
            g.set(out, { left: 0, right: "auto", zIndex: 0 });
            g.set(inn, { left: "auto", right: 0, zIndex: 1 });
          } else {
            g.set(out, { left: "auto", right: 0, zIndex: 0 });
            g.set(inn, { left: 0, right: "auto", zIndex: 1 });
          }
          g.to(out, { width: 0, ease: "power1.inOut", duration: 0.8 });
          g.to(inn, { width: "100%", ease: "power1.inOut", duration: 0.8 });
          g.to(nums[cur], { opacity: 0, y: forward ? "-1rem" : "1rem", duration: 0.8 });
          g.fromTo(nums[next], { opacity: 0, y: forward ? "1rem" : "-1rem" }, { opacity: 1, y: "0", duration: 0.8 });
          cur = next;
        },
      },
    });
    g.timeline({ scrollTrigger: { trigger: ".imageWrap", pin: true, start: "top top", end: () => "+=" + 10 * window.innerHeight, scrub: true } }).to(".progress", { width: "100%", ease: "none" });
  });
  return (
    <section ref={ref} id="Projects" className="bg-navy overflow-y-clip max-lg:hidden">
      <div className="trigger relative">
        <div className="wrapper relative flex min-h-svh items-stretch">
          {PROJECTS.map((p, i) => (
            <div key={i} className="content absolute top-0 left-16 flex h-full w-5/12 flex-col justify-between py-20 pr-24">
              <h3 className="heading-2 text-accent">{p.name}</h3>
              <div className="pb-45">
                <p className="kicker text-accent flex items-center gap-2 uppercase">
                  <Icon name="map_pin" className="text-green h-8 w-8" />
                  {p.location}
                </p>
                <div className="mt-10 space-y-6">
                  {p.descriptions.map((d, k) => (
                    <p key={k} className="paragraph text-sand">{d}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <div className="absolute bottom-20 left-16 flex items-center gap-5">
            <div className="bg-green h-px w-68">
              <div className="progress bg-accent h-full w-0" />
            </div>
            <div className="small text-green relative h-[1em] w-[2ch] overflow-hidden">
              {PROJECTS.map((_, i) => (
                <span key={i} className="progress-num absolute inset-0 leading-none">{String(i + 1).padStart(2, "0")}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="imageWrap absolute top-0 right-0 h-full w-[55vw]">
          {PROJECTS.map((p, i) => (
            <div key={i} className="imageContainer absolute top-0 right-0 h-dvh w-full overflow-hidden">
              <div className="imageInner absolute top-0 left-1/2 h-full w-[55vw] -translate-x-1/2">
                <img src={p.image} alt={p.name} className="absolute inset-0 h-full w-full object-cover object-center" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Projects (tablet / mobile) ------------------------------ */
function ProjectsGallery({ activeIndex }: { activeIndex: number }) {
  const ref = useScope<HTMLDivElement>((g) => {
    if (window.matchMedia("(max-width: 600px)").matches) return;
    g.to(".projects-parallaxInner", { y: "10%", scrollTrigger: { trigger: ".projects-parallaxWrap", scrub: true } });
  });
  return (
    <div ref={ref} className="relative w-full max-md:h-[calc(34rem+21.5rem)] max-md:pb-[21.5rem]">
      {PROJECTS.map((p, i) => {
        const on = activeIndex === i;
        return (
          <div key={p.name} className={cn("absolute top-0 h-screen overflow-hidden transition-[width] max-md:h-[calc(100%-21.5rem)] max-md:transition-none", on ? "right-auto left-0 z-2 w-full" : "pointer-events-none right-0 left-auto w-0 max-md:hidden")} style={{ zIndex: on ? 2 : 1 }}>
            <div className="projects-parallaxWrap relative h-full w-full">
              <div className="absolute top-0 left-1/2 h-full w-[55vw] -translate-x-1/2 max-xl:w-[50vw] max-lg:w-screen max-md:left-0 max-md:translate-x-0">
                <div className="projects-parallaxInner h-full w-full -translate-y-[10%] scale-120 max-md:translate-y-0 max-md:scale-100">
                  <img src={p.image} alt={p.name} className="absolute inset-0 h-full w-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ProjectItem({ name, isActive, onSelect, onHover }: { name: string; isActive: boolean; onSelect: () => void; onHover?: (e: React.MouseEvent<HTMLDivElement>) => void }) {
  return (
    <div className="group relative cursor-pointer overflow-hidden" onMouseEnter={onHover} onClick={onSelect}>
      <p className={cn("heading-2 text-cream-dark group-hover:text-accent flex items-center gap-6 py-2 leading-none transition-all duration-500 max-md:hidden max-md:text-[2.25rem]", isActive && "-translate-y-full")}>{name}</p>
      <p className={cn("heading-2 text-cream-dark group-hover:text-accent hidden flex-col items-start py-4 transition-all duration-500 max-md:flex max-md:pl-0 max-md:text-[2.25rem]", isActive && "-translate-y-full")}>{name}</p>
      <span className={cn("heading-2 text-accent absolute left-0 flex h-full w-full items-center gap-6 py-4 italic transition-all duration-500 max-lg:pl-4 max-md:flex-col max-md:items-start max-md:justify-center max-md:gap-1 max-md:pl-0 max-md:text-[2.25rem] max-md:not-italic", isActive ? "top-0 max-lg:top-1 max-md:top-0" : "top-full")}>
        {name}
        <span className="bg-accent absolute top-[40%] left-0 hidden h-[80%] w-0.5 -translate-y-1/2 max-lg:block max-md:top-1/2 max-md:hidden max-md:h-[60%]" />
      </span>
    </div>
  );
}

function useDropdown(active: number, open: boolean) {
  const list = useRef<HTMLDivElement>(null);
  const [m, setM] = useState({ closedHeight: 0, openHeight: 0, listOffset: 0 });
  useLayoutEffect(() => {
    const el = list.current;
    if (!el) return;
    const row = el.children[active] as HTMLElement | undefined;
    setM({ closedHeight: row?.offsetHeight ?? 0, openHeight: el.scrollHeight, listOffset: open ? 0 : (row?.offsetTop ?? 0) });
  }, [active, open]);
  return { list, m };
}

function MobilePanel({ active, setActive }: { active: number; setActive: (i: number) => void }) {
  const [open, setOpen] = useState(false);
  const { list, m } = useDropdown(active, open);
  const cur = PROJECTS[active];
  return (
    <div className="bg-navy absolute inset-x-0 bottom-0 z-10 flex flex-col md:hidden">
      <div className="-mb-px px-8 pt-4">
        <div className="relative">
          <button type="button" className="text-accent border-green absolute top-4 right-0 z-2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-all duration-300" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Toggle projects">
            <Icon name="carret_down" className={cn("h-2 w-4 transition-transform duration-500", open && "rotate-180")} />
          </button>
          <div className="overflow-hidden transition-[height] duration-500 ease-in-out" style={{ height: open ? m.openHeight : m.closedHeight }}>
            <div ref={list} className="divide-green relative divide-y transition-transform duration-500 ease-in-out" style={{ transform: `translateY(-${m.listOffset}px)` }}>
              {PROJECTS.map((p, i) => (
                <div key={i}>
                  <ProjectItem name={p.name} isActive={active === i} onSelect={() => { const same = active === i; if (!open && same) setOpen(true); else { if (!(open && same)) setActive(i); setOpen(false); } }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className={cn("bg-navy mx-8 space-y-4 border-t py-4 pb-10 transition", open ? "border-t-green" : "border-t-transparent", active === PROJECTS.length - 1 && "border-t-green")}>
        {cur.descriptions.map((d, i) => (
          <p key={i} className="paragraph text-sand">{d}</p>
        ))}
      </div>
    </div>
  );
}

function useDelayed<T>(value: T, delay = 300) {
  const [shown, setShown] = useState<T | null>(null);
  useLayoutEffect(() => {
    if (value === shown) return;
    if (shown === null) return void setShown(value);
    setShown(null);
    const id = setTimeout(() => setShown(value), delay);
    return () => clearTimeout(id);
  }, [value, shown, delay]);
  return shown;
}

function ProjectsTablet() {
  const [active, setActive] = useState(0);
  const shown = useDelayed(active, 300);
  const [open, setOpen] = useState(false);
  const [bar, setBar] = useState({ top: 0, height: 0, visible: false });
  const { list, m } = useDropdown(active, open);
  const ref = useScope<HTMLElement>((g) => {
    g.timeline({ scrollTrigger: { trigger: ".amenities-options-trigger", start: "top 70%" } })
      .fromTo(".amenities-options-reveal-image", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.inOut" }, 0)
      .fromTo(".amenities-options-reveal-content", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.inOut" }, 0)
      .fromTo(".amenities-options-reveal-image .reveal-image-zoom", { scale: 1.1 }, { scale: 1, duration: 1.2, ease: "power2.inOut" }, 0);
  });
  return (
    <section ref={ref} id="ProjectsTablet" className="max-md:bg-navy hidden max-lg:block">
      <div className="amenities-options-trigger trigger relative flex min-h-screen items-stretch py-20 max-xl:py-15 max-md:min-h-auto max-md:py-0">
        <div className="amenities-options-reveal-content wrapper relative flex items-end justify-between max-lg:pointer-events-none max-lg:z-1 max-md:hidden">
          <div className="flex h-full w-5/12 flex-col items-start justify-between gap-10 pr-20 max-xl:w-1/2 max-lg:w-full max-lg:pr-0">
            <div className="w-full">
              <div className="list relative max-lg:hidden" onMouseLeave={() => setBar((b) => ({ ...b, visible: false }))}>
                <div className="bg-pine-green pointer-events-none absolute top-0 -left-4 w-0.5 transition-all" style={{ height: `${bar.height}px`, transform: `translateY(${bar.top}px)`, opacity: +bar.visible }} />
                {PROJECTS.map((p, i) => (
                  <ProjectItem key={i} name={p.name} isActive={active === i} onSelect={() => setActive((c) => c)} onHover={(e) => { if (active !== i) { const el = e.currentTarget; const h = el.offsetHeight; const bh = 0.8 * h; setBar({ top: el.offsetTop + (h - bh) / 2, height: bh, visible: true }); } }} />
                ))}
              </div>
              <div className="relative hidden w-full max-lg:pointer-events-auto max-lg:block max-md:hidden">
                <div className="bg-navy relative w-full rounded-2xl px-8 py-4">
                  <button type="button" className="text-accent absolute top-10.5 right-0 z-2 flex cursor-pointer px-5" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Toggle projects">
                    <Icon name="carret_down" className={cn("h-2 w-4 transition-transform duration-500", open && "rotate-180")} />
                  </button>
                  <div className="overflow-hidden transition-[height] duration-500 ease-in-out" style={{ height: open ? m.openHeight : m.closedHeight }}>
                    <div ref={list} className="relative transition-transform duration-500 ease-in-out" style={{ transform: `translateY(-${m.listOffset}px)` }}>
                      {PROJECTS.map((p, i) => (
                        <div key={i}>
                          <ProjectItem name={p.name} isActive={active === i} onSelect={() => { const same = active === i; if (!open && same) setOpen(true); else { if (!(open && same)) setActive(i); setOpen(false); } }} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="border-t-green max-lg:bg-navy relative min-h-70 w-full border-t pb-40 max-lg:pointer-events-auto max-lg:rounded-2xl max-lg:border-t-0 max-lg:px-8 max-lg:py-4 max-md:hidden">
              {PROJECTS.map((p, i) => {
                const on = shown === i;
                return (
                  <div key={`${i}-details`} className="absolute top-8 left-0 transition-opacity max-xl:top-10 max-lg:top-4 max-lg:left-8" style={{ opacity: +on, pointerEvents: on ? "auto" : "none", transitionDuration: "300ms", transitionDelay: on ? "300ms" : "0ms" }}>
                    <p className="kicker text-accent mb-4 flex items-center gap-2 uppercase">
                      <Icon name="map_pin" className="text-green h-8 w-8" />
                      {p.location}
                    </p>
                    <div className="mt-5 space-y-6 pr-8">
                      {p.descriptions.map((d, k) => (
                        <p key={k} className="paragraph text-sand">{d}</p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="relative hidden w-full max-md:block">
          <div className="amenities-options-reveal-image relative z-0 w-full">
            <div className="reveal-image-zoom relative w-full">
              <ProjectsGallery activeIndex={active} />
            </div>
          </div>
          <MobilePanel active={active} setActive={setActive} />
        </div>
        <div className="amenities-options-reveal-image reveal-image absolute top-0 right-0 h-full w-[55vw] max-xl:w-1/2 max-lg:w-full max-md:hidden">
          <div className="reveal-image-zoom relative h-full w-full">
            <ProjectsGallery activeIndex={active} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="bg-sand py-20 max-md:py-12">
      <div className="wrapper flex items-start justify-between gap-10 max-lg:flex-col">
        <div className="max-w-3xl">
          <p className="kicker text-golden uppercase">Contact</p>
          <h2 className="heading-2 text-pine-green mt-4 max-md:text-[2.25rem]">Reach out to J-Trace Construction.</h2>
        </div>
        <div className="w-1/3 max-lg:w-full">
          <ContactDetails labelClassName="text-golden" valueClassName="text-pine-green" />
        </div>
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <>
      <div className="overflow-x-clip">
        <Hero />
        <Static1 />
        <ProjectsDesktop />
        <ProjectsTablet />
        <Static2 />
        <ContactSection />
      </div>
      <Footer />
    </>
  );
}
