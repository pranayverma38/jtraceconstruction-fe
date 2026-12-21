"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { M } from "@/lib/messages";
import { Button } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { NavLink } from "@/components/NavLink";
import { SplitReveal } from "@/components/SplitReveal";
import { Footer } from "@/components/Footer";

const A = M.AboutUs;

const R2 = "https://pub-1e975e515b6c46b9b238f5c847c06be6.r2.dev";
const HERO_IMG = `${R2}/gallery/exterior/finalSM-106-compressed.jpg`;
const STORY_IMG_MAIN = `${R2}/gallery/kitchen/4001university-13-compressed.jpg`;
const STORY_IMG_ACCENT = `${R2}/gallery/details/DSC06090-compressed.jpg`;
const PHILOSOPHY_IMG = `${R2}/gallery/living/finalSM-51-compressed.jpg`;

const NEIGHBORHOOD_IMAGES = [
  `${R2}/gallery/exterior/finalSM-109-compressed.jpg`,
  `${R2}/gallery/exterior/untitled-27-compressed.jpg`,
  `${R2}/gallery/bathroom/finalSM-61-compressed.jpg`,
];

const STRIP_IMAGES = [
  [`${R2}/gallery/bedroom/finalSM-29-compressed.jpg`, `${R2}/gallery/dining/finalSMfirstset-56-compressed.jpg`],
  [`${R2}/gallery/kitchen/4001university-7-compressed.jpg`, `${R2}/gallery/details/finalSMfirstset-23-compressed.jpg`],
  [`${R2}/gallery/living/DSC06357-compressed.jpg`, `${R2}/gallery/bathroom/DSC06373-compressed.jpg`],
];

/* --------------------------------- Hero --------------------------------- */
function Hero() {
  const t = A.Hero;
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".au-hero-bg", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 },
        });
      });
      gsap
        .timeline({ repeat: -1, ease: "power2.inOut", duration: 0.8 })
        .fromTo(".au-hero-arrow", { y: "-0.5rem", opacity: 0 }, { y: 0, opacity: 1 })
        .to(".au-hero-arrow", { y: "0.5rem", opacity: 0 });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="AboutHero" className="bg-pine-green relative flex min-h-[100svh] items-stretch overflow-clip">
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="A J-Trace Construction whole-house remodel exterior"
          loading="eager"
          fetchPriority="high"
          className="au-hero-bg h-[120%] w-full -translate-y-[8%] object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a2016]/95 via-[#1a2016]/55 to-[#1a2016]/20" />
      </div>

      <div className="wrapper relative z-1 flex w-full flex-col justify-end gap-10 pt-50 pb-24 max-lg:gap-8 max-lg:pb-20 max-md:pt-40 max-md:pb-16">
        <SplitReveal as="p" className="kicker text-golden uppercase">{t.kicker}</SplitReveal>
        <SplitReveal as="h1" className="hero text-sand max-w-full text-balance uppercase max-md:text-[2.6rem] max-[420px]:text-[2.1rem]">{t.heading}</SplitReveal>
        <div className="flex items-end justify-between gap-10 max-lg:flex-col max-lg:items-start max-lg:gap-6">
          <SplitReveal type="paragraph" as="p" triggerVars={{ start: "top bottom" }} className="paragraph text-sand/80 max-w-xl">{t.paragraph}</SplitReveal>
          <div className="flex shrink-0 gap-4 max-md:w-full max-md:flex-col">
            <NavLink href="/contact" className="max-md:w-full">
              <Button variant="darkFill" className="max-md:w-full">{t.ctaPrimary}<Icon name="arrow_right" className="h-2.25 w-6" /></Button>
            </NavLink>
            <NavLink href="/our-team" className="max-md:w-full">
              <Button variant="darkOutline" className="max-md:w-full">{t.ctaSecondary}<Icon name="arrow_right" className="h-2.25 w-6" /></Button>
            </NavLink>
          </div>
        </div>
      </div>

      <div className="border-cream-dark/60 absolute bottom-8 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border max-md:bottom-6">
        <Icon name="arrow_down" className="text-cream-dark au-hero-arrow h-5 w-2" />
      </div>
    </section>
  );
}

/* --------------------------------- Story --------------------------------- */
function Story() {
  const t = A.Story;
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mobile = window.matchMedia("(max-width: 600px)").matches;
      gsap.fromTo(
        ".au-story-img",
        { opacity: 0, scale: 1.08, filter: "blur(10px)" },
        { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.2, stagger: 0.25, ease: "power1.out", scrollTrigger: { trigger: root.current, start: "top 75%" } },
      );
      if (!mobile) {
        gsap.set(".au-story-img-main", { yPercent: -8 });
        gsap.set(".au-story-img-accent", { yPercent: 6 });
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, scrub: true } })
          .to(".au-story-img-main", { yPercent: 10 }, 0)
          .to(".au-story-img-accent", { yPercent: -14 }, 0);
      }
    },
    { scope: root },
  );

  return (
    <section ref={root} id="Story" className="bg-sand text-pine-green">
      <div className="wrapper flex min-h-svh items-center gap-24 py-28 max-lg:flex-col max-lg:gap-14 max-lg:py-20 max-md:py-16">
        <div className="w-5/12 space-y-10 max-lg:w-full">
          <SplitReveal as="p" className="kicker text-golden uppercase">{t.kicker}</SplitReveal>
          <SplitReveal as="h2" className="heading-2 max-w-lg">{t.heading}</SplitReveal>
          <SplitReveal type="paragraph" as="p" triggerVars={{ start: "top 85%" }} className="paragraph text-pine-green/80 max-w-md">{t.paragraph1}</SplitReveal>
          <div className="space-y-5">
            <p className="detail text-golden uppercase">{t.pillarsLabel}</p>
            <ul className="space-y-4">
              {t.pillars.map((pillar) => (
                <li key={pillar.label} className="flex gap-4">
                  <span className="bg-golden mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                  <p className="paragraph text-pine-green/80 max-w-md">
                    <span className="text-pine-green font-medium">{pillar.label}:</span> {pillar.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative flex w-1/2 items-center justify-center max-lg:w-full max-lg:pt-4">
          <div className="au-story-img au-story-img-main relative h-130 w-100 overflow-hidden rounded-[2.5rem] max-lg:h-90 max-lg:w-70 max-md:h-75 max-md:w-56">
            <img src={STORY_IMG_MAIN} alt="J-Trace Construction kitchen remodel" loading="lazy" decoding="async" className="h-full w-full scale-115 object-cover object-center" />
          </div>
          <div className="au-story-img au-story-img-accent absolute -right-4 bottom-0 h-80 w-62 overflow-hidden rounded-[2rem] shadow-2xl max-lg:-right-2 max-lg:h-54 max-lg:w-44 max-md:h-44 max-md:w-36">
            <img src={STORY_IMG_ACCENT} alt="A refined architectural detail from a J-Trace project" loading="lazy" decoding="async" className="h-full w-full scale-115 object-cover object-center" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Owner Bio ------------------------------ */
function OwnerBio() {
  const t = A.Philosophy;
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".au-phil-img",
          { scale: 1.25 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.8 } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="OwnerBio" className="relative flex min-h-[100svh] items-center overflow-clip bg-black">
      <img src={PHILOSOPHY_IMG} alt="A living room completed by J-Trace Construction" loading="lazy" decoding="async" className="au-phil-img absolute inset-0 h-full w-full object-cover opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/35" />
      <div className="wrapper relative z-1 flex flex-col gap-10 py-20 max-md:gap-8 max-md:py-16">
        <SplitReveal as="p" className="kicker text-golden uppercase">{t.kicker}</SplitReveal>
        <SplitReveal as="h2" className="heading-1 text-sand max-w-4xl">{t.name}, {t.role}</SplitReveal>
        <div className="max-w-2xl space-y-6">
          {t.paragraphs.map((paragraph, i) => (
            <SplitReveal key={i} type="paragraph" as="p" triggerVars={{ start: "top 90%" }} className="paragraph text-sand/75">{paragraph}</SplitReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Neighborhoods ----------------------------- */
function Neighborhoods() {
  const t = A.Neighborhoods;
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".au-hood-card",
        { opacity: 0, y: 48 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 75%" } },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="Neighborhoods" className="bg-pine-green text-cream">
      <div className="wrapper py-28 max-md:py-16">
        <div className="mb-16 max-w-xl max-md:mb-10">
          <SplitReveal as="p" className="kicker text-golden mb-4 uppercase">{t.kicker}</SplitReveal>
          <SplitReveal as="h2" className="heading-2 text-cream">{t.heading}</SplitReveal>
          <SplitReveal type="paragraph" as="p" triggerVars={{ start: "top 85%" }} className="paragraph text-cream-dark mt-6">{t.paragraph}</SplitReveal>
        </div>

        <div className="grid grid-cols-3 gap-8 max-lg:grid-cols-1 max-lg:gap-6">
          {t.items.map((hood, i) => (
            <div key={hood.name} className="au-hood-card group relative overflow-hidden rounded-2xl">
              <div className="relative h-115 w-full overflow-hidden max-md:h-90">
                <img
                  src={NEIGHBORHOOD_IMAGES[i]}
                  alt={`A J-Trace Construction project in ${hood.name}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-2 p-7 max-md:p-6">
                <h3 className="font-editorialOld text-sand text-2xl">{hood.name}</h3>
                <p className="small text-cream-dark max-w-70">{hood.blurb}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Gallery strip ------------------------------ */
function GalleryStrip() {
  const t = A.GalleryStrip;
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cols = gsap.utils.toArray<HTMLElement>(".au-strip-col", root.current!);
        const speeds = window.matchMedia("(max-width: 600px)").matches ? [8, 4, 8] : [16, -10, 16];
        cols.forEach((col, i) => {
          gsap.fromTo(col, { yPercent: -speeds[i] }, { yPercent: speeds[i], ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6 } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="GalleryStrip" className="bg-sand text-pine-green overflow-hidden">
      <div className="wrapper pt-28 pb-10 max-md:pt-16 max-md:pb-6">
        <div className="flex items-end justify-between gap-10 max-md:flex-col max-md:items-start max-md:gap-4">
          <SplitReveal as="p" className="kicker text-golden uppercase">{t.kicker}</SplitReveal>
          <NavLink href="/gallery" className="link text-golden shrink-0 hover:opacity-70 max-md:hidden">{t.cta}</NavLink>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 px-6 pb-28 max-md:gap-3 max-md:pb-14">
        {STRIP_IMAGES.map((col, i) => (
          <div key={i} className={cn("au-strip-col flex flex-col gap-6 max-md:gap-3", i === 1 && "mt-20 max-md:mt-10")}>
            {col.map((src) => (
              <div key={src} className="aspect-[3/4] overflow-hidden rounded-2xl">
                <img src={src} alt="A detail from a J-Trace Construction project" loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        ))}
      </div>

      <NavLink href="/gallery" className="link text-golden mx-auto mb-14 block w-fit hover:opacity-70 md:hidden">{t.cta}</NavLink>
    </section>
  );
}

/* ----------------------------------- CTA ----------------------------------- */
function Cta() {
  const t = A.Cta;
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo(".au-cta-piece", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: root.current, start: "top 80%" } });
  }, { scope: root });

  return (
    <section ref={root} id="AboutCta" className="bg-golden text-pine-green">
      <div className="wrapper flex flex-col items-center gap-8 py-28 text-center max-md:py-20">
        <h2 className="au-cta-piece heading-2 max-w-4xl lg:whitespace-nowrap">{t.heading}</h2>
        <p className="au-cta-piece paragraph max-w-md text-pine-green/80">{t.paragraph}</p>
        <NavLink href="/contact" className="au-cta-piece">
          <Button variant="lightFill">{t.cta}<Icon name="arrow_right" className="h-2.25 w-6" /></Button>
        </NavLink>
      </div>
    </section>
  );
}

export function AboutUsPage() {
  return (
    <>
      <Hero />
      <Story />
      <OwnerBio />
      <Neighborhoods />
      <GalleryStrip />
      <Cta />
      <Footer />
    </>
  );
}
