"use client";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useScope } from "@/lib/useScope";
import { Home } from "@/lib/messages";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { LazyVideo } from "./LazyVideo";
import { SplitReveal } from "./SplitReveal";

const R = "#Roots";
const maskCls = (size: string, n: number) =>
  `mask h-auto w-full mask-[url('/home/roots/mask${n}.svg')] mask-size-[${size}] mask-center mask-no-repeat [-webkit-mask-image:url('/home/roots/mask${n}.svg')] [-webkit-mask-size:${size}]`;

function RootsDesktop() {
  const t = Home.Roots;
  const a = useRef<HTMLDivElement>(null); // image2
  const b = useRef<HTMLDivElement>(null); // video (image1)
  const c = useRef<HTMLDivElement>(null); // image3

  const ref = useScope<HTMLElement>((g, Split) => {
    const huge = new Split(`${R} .huge`, { type: "chars, words" });
    g.from(huge.chars, { x: "100vw", stagger: 0.1, duration: 1.7, ease: "power2.inOut", scrollTrigger: { trigger: `${R} .trigger` } });
    g.from(`${R} .mask`, { maskSize: "0", stagger: 0.3, ease: "power2.inOut", duration: 1.5, delay: 2, scrollTrigger: { trigger: `${R} .trigger`, start: "top 70%" } });
    g.set(`${R} .roots-kicker-wrap`, { y: "-10rem" });
    g.to(`${R} .roots-kicker-wrap`, { scrollTrigger: { trigger: `${R} .trigger`, scrub: true }, y: "+=15rem" });
  });

  // mouse-follow parallax on the three media blocks
  useEffect(() => {
    const defs = [
      { el: b.current, strength: 0.09, init: { xPercent: -50, yPercent: -50 } },
      { el: a.current, strength: 0.06, init: {} },
      { el: c.current, strength: 0.035, init: { yPercent: -50 } },
    ]
      .filter((d) => d.el)
      .map(({ el, strength, init }) => {
        gsap.set(el!, init);
        return { xTo: gsap.quickTo(el!, "x", { duration: 1.2, ease: "power3" }), yTo: gsap.quickTo(el!, "y", { duration: 1.2, ease: "power3" }), strength };
      });
    const onMove = (e: MouseEvent) => {
      const x = e.clientX - window.innerWidth / 2;
      const y = e.clientY - window.innerHeight / 2;
      defs.forEach(({ xTo, yTo, strength }) => { xTo(x * strength); yTo(y * strength); });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section ref={ref} id="Roots" className="bg-navy relative z-1 min-h-screen overflow-clip max-md:hidden">
      <div className="trigger relative flex min-h-screen flex-col justify-center pt-40 pb-40 max-xl:py-20">
        <div className="roots-kicker-wrap wrapper flex">
          <div className="w-1/12 max-lg:w-1/6" />
          <div className="w-1/6 max-lg:w-1/3">
            <SplitReveal as="p" className="kicker text-accent uppercase">{t.tag}</SplitReveal>
          </div>
        </div>
        <div ref={c} className="absolute top-[55%] right-1/10 w-230 max-w-none will-change-transform max-xl:right-16 max-xl:w-143 max-lg:top-[50%] max-lg:w-125">
          <img src="/home/roots/image3.webp" alt="Roots" width={926} height={507} className={maskCls("100%", 3)} />
        </div>
        <div className="roots-kicker-wrap wrapper relative z-1 mt-15 flex justify-center">
          <h2 className="huge text-cream-dark text-center whitespace-nowrap uppercase max-xl:text-[15rem] max-lg:text-left max-lg:text-[12.5rem] max-lg:whitespace-normal">{t.heading}</h2>
        </div>
        <div ref={a} className="absolute top-[30%] left-1/2 z-2 w-180 max-w-none will-change-transform max-xl:right-28 max-xl:left-auto max-xl:w-120 max-lg:right-20 max-lg:w-100">
          <img src="/home/roots/image2.webp" alt="Roots" width={724} height={550} className={`${maskCls("100%", 2)} -translate-y-1/2`} />
        </div>
        <div ref={b} className="absolute top-1/2 left-1/2 z-2 w-156 max-w-none will-change-transform max-xl:w-120 max-xl:translate-x-1/2 max-lg:top-[55%] max-lg:w-95 max-lg:translate-x-0">
          <div className="mask h-auto w-full mask-[url('/home/roots/mask1.svg')] mask-size-[95%] mask-center mask-no-repeat object-cover [-webkit-mask-image:url('/home/roots/mask1.svg')] [-webkit-mask-size:95%]">
            <LazyVideo src="/home/roots/image1.mp4" className="h-full w-full translate-y-1/10 scale-130 object-cover" />
          </div>
        </div>
        <div className="wrapper roots-kicker-wrap relative z-2 mt-20 flex max-lg:mt-50">
          <div className="w-1/12 max-lg:hidden" />
          <div className="w-5/12 max-xl:w-6/12 max-lg:w-full">
            <SplitReveal as="p" className="heading-2 text-sand max-xl:text-[3.25rem] max-lg:text-[3rem]">{t.description}</SplitReveal>
            <a href="#ResidenceOptions" className="mt-15 inline-block max-xl:mt-10">
              <Button variant="darkOutline">{t.cta}<Icon name="arrow_right" className="h-2.25 w-6" /></Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- mobile (≤600): 400vh sticky scroller, scripted exactly like the original ---- */
const RM = "#RootsMobile";
const RMZ = `${RM} .roots-scroller`;
const SHOW = { opacity: 1, y: 0, filter: "blur(0px)", ease: "power1.inOut", pointerEvents: "auto", overwrite: "auto" } as const;
const HIDE = { opacity: 0, y: "2rem", filter: "blur(4px)", ease: "power1.inOut", pointerEvents: "none", overwrite: "auto" } as const;

function RootsMobile() {
  const t = Home.Roots;
  const ref = useScope<HTMLElement>((g, Split) => {
    const huge = new Split(`${RM} .roots-huge`, { type: "chars, words" });
    const para = new Split(`${RM} .roots-paragraph`, { type: "words" });
    g.set(huge.chars, { x: "100vw", opacity: 0, filter: "blur(4px)" });
    g.set(`${RM} .roots-image`, { scale: 1.1, opacity: 0, filter: "blur(4px)" });
    g.set([para.words, `${RM} .roots-button`], HIDE);
    g.set(`${RM} .progress-num-1`, { y: 0, opacity: 1, filter: "blur(0px)" });
    g.set(`${RM} .progress-num-2`, { y: "1rem", opacity: 0, filter: "blur(4px)" });
    const a = g.timeline({ paused: true }).to(huge.chars, { x: 0, opacity: 1, filter: "blur(0px)", duration: 1.5, stagger: 0.08, ease: "power2.inOut" });
    const r = g.timeline({ paused: true }).to(`${RM} .roots-image`, { scale: 1, opacity: 1, filter: "blur(0px)", duration: 1.2, stagger: 0.3, ease: "power2.inOut", delay: 1.5 });
    ScrollTrigger.create({ trigger: RMZ, start: "0% top", end: "45% top", onEnter: () => { a.restart(); r.restart(); }, onEnterBack: () => { a.restart(); r.restart(); }, onLeave: () => { a.reverse(); r.reverse(); }, onLeaveBack: () => { a.reverse(); r.reverse(); } });
    const s = g.timeline({ paused: true }).to(para.words, { ...SHOW, duration: 0.8, stagger: 0.05 }).to(`${RM} .roots-button`, { ...SHOW, duration: 0.8 }, 0.15);
    ScrollTrigger.create({ trigger: RMZ, start: "50% top", end: "bottom bottom", onEnter: () => s.play(), onEnterBack: () => s.play(), onLeaveBack: () => s.reverse() });
    g.timeline({ scrollTrigger: { trigger: RMZ, start: "top top", end: "bottom bottom", scrub: true } })
      .to(`${RM} .progress-fill`, { width: "100%", ease: "none", duration: 1 }, 0)
      .to(`${RM} .progress-num-1`, { y: "-1rem", opacity: 0, filter: "blur(4px)", ease: "power1.inOut", duration: 0.14 }, 0.5)
      .to(`${RM} .progress-num-2`, { y: 0, opacity: 1, filter: "blur(0px)", ease: "power1.inOut", duration: 0.14 }, 0.5);
  });

  return (
    <section ref={ref} id="RootsMobile" className="bg-navy relative z-1 hidden overflow-clip max-md:block">
      <div className="roots-scroller relative h-[400vh]">
        <div className="sticky top-0 left-0 flex h-screen w-full flex-col justify-center overflow-clip">
          <div className="wrapper pointer-events-none absolute top-36 left-0 z-20 w-full">
            <p className="kicker text-accent uppercase">{t.tag}</p>
          </div>
          <div className="roots-screen1 absolute inset-0 h-full w-full">
            <div className="roots-image absolute right-6 bottom-[0%] w-90 max-w-none">
              <img src="/home/roots/image3.webp" alt="Roots" width={926} height={507} className={maskCls("100%", 3)} />
            </div>
            <div className="wrapper relative z-1 mt-54 flex justify-center px-6">
              <h2 className="roots-huge huge text-cream-dark text-left text-[6rem] whitespace-normal uppercase">{t.heading}</h2>
            </div>
            <div className="roots-image absolute top-[58%] right-6 z-2 w-70 max-w-none">
              <img src="/home/roots/image2.webp" alt="Roots" width={724} height={550} className={`${maskCls("100%", 2)} -translate-y-1/2`} />
            </div>
            <div className="roots-image absolute bottom-0 left-6 z-2 w-70 max-w-none">
              <div className="mask h-auto w-full mask-[url('/home/roots/mask1.svg')] mask-size-[95%] mask-center mask-no-repeat object-cover [-webkit-mask-image:url('/home/roots/mask1.svg')] [-webkit-mask-size:95%]">
                <LazyVideo src="/home/roots/image1.mp4" className="h-full w-full translate-y-1/10 scale-130 object-cover" />
              </div>
            </div>
          </div>
          <div className="roots-screen2 pointer-events-none absolute inset-0 z-10 flex h-full w-full items-end px-6 pb-30">
            <div className="w-full">
              <p className="roots-paragraph heading-2 text-sand text-[2.5rem]">{t.description}</p>
              <a href="#ResidenceOptions" className="roots-button pointer-events-auto mt-10 inline-block w-full">
                <Button variant="darkOutline">{t.cta}<Icon name="arrow_right" className="h-2.5 w-6" /></Button>
              </a>
            </div>
          </div>
          <div className="absolute top-23 left-6 flex items-center gap-5">
            <div className="bg-green relative h-px w-32"><div className="progress-fill bg-accent absolute top-0 left-0 h-full w-0" /></div>
            <div className="small text-green relative h-[1em] w-[2ch] leading-none">
              <span className="progress-num-1 absolute inset-0">01</span>
              <span className="progress-num-2 absolute inset-0">02</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Roots() {
  return (
    <>
      <RootsDesktop />
      <RootsMobile />
    </>
  );
}
