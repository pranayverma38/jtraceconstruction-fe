"use client";
import { useScope } from "@/lib/useScope";
import { bgSection } from "@/lib/bgSection";
import { Home } from "@/lib/messages";
import { SplitReveal } from "./SplitReveal";
import { LazyVideo } from "./LazyVideo";
import { Button } from "./Button";
import { Icon } from "./Icon";

export function Location() {
  const t = Home.Location;
  const ref = useScope<HTMLElement>((g) => bgSection(g));
  return (
    <section ref={ref} id="Location" className="relative z-1">
      <div className="trigger relative flex min-h-screen w-full items-stretch overflow-clip">
        <img src="https://pub-1e975e515b6c46b9b238f5c847c06be6.r2.dev/images/finalSM-46-optimized.webp" alt="Location" className="background absolute top-1/3 h-[calc(100%+20rem)] w-full -translate-y-1/2 object-cover object-[20%_50%]" loading="eager" />
        <div className="pointer-events-none absolute inset-0 bg-black/20" />
        <div className="wrapper relative z-1 flex items-stretch max-lg:flex-col">
          <div className="w-1/12 max-2xl:hidden" />
          <div className="w-1/3 pt-30 max-lg:w-full max-lg:pt-10 max-md:self-center max-md:pt-16">
            <div className="videoWrap relative mx-auto aspect-[9/16] w-full max-w-[20rem] overflow-hidden rounded-[2.5rem] border border-white/15 bg-black shadow-[0_20px_60px_rgba(0,0,0,0.35)] max-lg:max-w-[18rem] max-md:max-w-[16rem]">
              <LazyVideo src="https://pub-1e975e515b6c46b9b238f5c847c06be6.r2.dev/images/copy_EDE6BFBD-59B8-4A95-BFBD-BCC2BBB2F5EC.MOV" className="absolute inset-0 h-full w-full scale-[1.12] -translate-y-[4%] object-cover" />
            </div>
          </div>
          <div className="flex w-7/12 flex-col items-end justify-between py-30 max-2xl:w-2/3 max-lg:h-full max-lg:w-full max-lg:pt-50 max-lg:pb-10 max-md:items-start max-md:gap-10 max-md:pt-23">
            <SplitReveal as="p" type="paragraph" className="paragraph text-sand w-3/7 max-2xl:w-1/2 max-md:w-3/4">{t.paragraph}</SplitReveal>
            <SplitReveal as="h2" className="hero text-cream-dark uppercase max-lg:mt-50 max-md:mt-0">{t.heading}</SplitReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Residences() {
  const t = Home.Residence;
  const ref = useScope<HTMLElement>((g) => bgSection(g));
  return (
    <section ref={ref} id="Residences" className="relative z-1">
      <div className="trigger relative flex min-h-screen w-full flex-col items-stretch justify-between gap-25 overflow-clip pb-30 max-2xl:gap-20 max-2xl:pb-15 max-md:gap-25">
        <img src="/home/residences/residences-hero.webp" alt="Location" className="background absolute top-1/3 h-[calc(100%+20rem)] w-full -translate-y-1/2 object-cover object-top max-2xl:object-[50%_70%] max-lg:object-[70%_80%]" loading="eager" />
        <div className="wrapper relative z-1 flex items-stretch gap-5 max-md:justify-end">
          <div className="w-1/12 max-2xl:hidden" />
          <div className="w-1/3 pt-50 max-2xl:pt-15 max-lg:w-2/3 max-lg:pt-60 max-md:w-3/4 max-md:pt-30">
            <div className="videoWrap relative aspect-[1.43/1] w-full overflow-hidden rounded-[1.25rem]">
              <LazyVideo src="/home/residences/interior.mp4" className="portrait absolute -top-35 left-1/2 h-auto w-[160%] max-w-none -translate-x-1/2 object-cover" />
            </div>
          </div>
        </div>
        <div className="wrapper flex items-end gap-5 max-2xl:flex-1 max-2xl:flex-col max-2xl:items-start max-2xl:justify-between max-lg:gap-35">
          <div className="w-7/12 max-2xl:mb-10 max-2xl:w-full">
            <SplitReveal as="h2" className="hero text-golden uppercase">{t.heading}</SplitReveal>
          </div>
          <div className="w-2/7 max-2xl:w-2/3 max-2xl:self-end max-lg:w-1/2 max-md:w-full">
            <SplitReveal as="p" type="paragraph" className="paragraph text-golden max-2xl:w-3/5 max-lg:w-full">{t.paragraph}</SplitReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BusinessSpaces() {
  const t = Home.BusinessSpaces;
  const ref = useScope<HTMLElement>((g) => bgSection(g));
  return (
    <section ref={ref} id="BusinessSpaces" className="relative z-1">
      <div className="trigger relative flex min-h-screen w-full items-stretch overflow-clip py-30 max-xl:py-20 max-lg:pt-40 max-lg:pb-30">
        <img src="/home/business/business.webp" alt="Location" className="background absolute top-1/3 h-[calc(100%+20rem)] w-full -translate-y-1/2 object-cover" loading="lazy" decoding="async" />
        <div className="wrapper relative z-1 flex flex-col justify-between max-lg:gap-30 max-md:gap-12">
          <SplitReveal as="h2" gsapVars={{ delay: 0.5 }} className="hero text-cream-dark uppercase w-3/4 max-md:w-3/4 max-xl:w-full max-lg:whitespace-normal">{t.heading}</SplitReveal>
          <div className="flex items-end justify-between gap-5 max-lg:flex-col max-lg:items-start">
            <div className="flex w-1/4 flex-col items-end justify-between max-xl:w-1/3 max-lg:w-2/3 max-md:w-full">
              <div className="hidden w-1/4 max-lg:block" />
              <SplitReveal as="p" type="paragraph" triggerVars={{ start: "top bottom" }} className="paragraph text-sand max-lg:w-3/4">{t.paragraph}</SplitReveal>
            </div>
            <div className="w-5/12 pt-30 max-xl:w-1/3 max-lg:w-2/3 max-lg:self-end max-lg:pt-10 max-md:w-3/4 max-md:pt-30">
              <div className="videoWrap relative aspect-[1.43/1] w-4/5 overflow-hidden rounded-[1.25rem] max-xl:w-full">
                <LazyVideo src="/home/business/business.mp4" className="portrait absolute -top-35 left-1/2 h-auto w-[180%] max-w-none -translate-x-1/2 object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Amenities() {
  const t = Home.Amenities;
  const ref = useScope<HTMLElement>((g) => bgSection(g));
  return (
    <section ref={ref} id="Amenities" className="relative z-1">
      <div className="trigger relative flex min-h-screen w-full items-stretch overflow-clip">
        <img src="/home/amenities/amenities-bg.webp" alt="Amenities" className="background absolute top-1/3 h-[calc(100%+20rem)] w-full -translate-y-1/2 object-cover max-md:object-[60%_50%]" loading="eager" />
        <div className="wrapper relative z-1 flex items-stretch max-lg:flex-col-reverse max-md:flex-col">
          <div className="flex w-1/3 flex-col items-start justify-between py-30 max-lg:w-2/3 max-lg:flex-col-reverse max-lg:pt-0 max-lg:pb-15 max-md:w-3/4 max-md:pt-10 max-md:pb-5">
            <div className="videoWrap relative aspect-[1.43/1] w-full overflow-hidden rounded-[1.25rem]">
              <LazyVideo src="/home/amenities/amenities.mp4" className="portrait absolute -top-35 left-1/2 h-auto w-[200%] max-w-none -translate-x-1/2 object-cover" />
            </div>
            <SplitReveal as="p" type="paragraph" className="paragraph text-sand w-3/4 max-xl:w-full max-lg:mb-40 max-md:hidden">{t.description}</SplitReveal>
          </div>
          <div className="flex w-2/3 flex-col items-end justify-end gap-5 py-30 max-lg:items-start max-lg:pt-55 max-lg:pb-8 max-md:w-full max-md:flex-1 max-md:pt-0">
            <SplitReveal as="h2" className="hero text-cream-dark whitespace-nowrap uppercase max-xl:text-[8rem] max-lg:text-[6.5rem] max-md:text-[3rem]">{t.heading}</SplitReveal>
            <SplitReveal as="p" type="paragraph" className="paragraph text-sand mt-auto hidden w-3/4 pt-10 max-md:block">{t.description}</SplitReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Installment() {
  const t = Home.Installment;
  const phases = [
    { percent: "20%", label: t.phase1 },
    { percent: "20%", label: t.phase2 },
    { percent: "20%", label: t.phase3 },
    { percent: "30%", label: t.phase4 },
    { percent: "10%", label: t.phase5 },
  ];
  const ref = useScope<HTMLElement>((g) => {
    const mobile = window.matchMedia("(max-width: 600px)").matches;
    g.timeline({ scrollTrigger: { trigger: ".installment-trigger", start: "top 70%" } })
      .fromTo(".installment-reveal-image", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.inOut" }, 0)
      .fromTo(".installment-reveal-content", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.inOut" }, 0)
      .fromTo(".installment-reveal-image .reveal-image-zoom", { scale: 1.1 }, { scale: 1, duration: 1.2, ease: "power2.inOut" }, 0);
    g.set(".installment-parallax", { top: mobile ? "-=5rem" : "-=10rem" });
    g.to(".installment-parallax", { top: mobile ? "+=10rem" : "+=20rem", scrollTrigger: { trigger: ".installment-trigger", scrub: true } });
  });
  const Panel = () => (
    <div className="flex h-full flex-col justify-between gap-16 pl-10 max-xl:pl-17 max-lg:relative max-lg:pl-0 max-md:gap-4">
      <div className="max-lg:flex max-lg:gap-15 max-md:flex-col max-md:gap-3">
        <SplitReveal className="heading-2 text-cream-dark mb-15 max-md:mb-0">{t.heading}</SplitReveal>
        <ul className="divide-cream-dark/40 divide-y">
          {phases.map((p) => (
            <li key={p.label} className="border-b-green mb-4 flex items-center justify-start gap-4 border-b pb-4 max-lg:justify-start max-md:mb-0 max-md:gap-8 max-md:py-2">
              <SplitReveal className="heading-2 text-accent translate-y-0 whitespace-nowrap italic max-lg:not-italic">{p.percent}</SplitReveal>
              <SplitReveal className="detail text-sand">{p.label}</SplitReveal>
            </li>
          ))}
        </ul>
      </div>
      <a target="_blank" rel="noopener noreferrer" href="#" className="mt-auto max-lg:absolute max-lg:bottom-0 max-lg:left-0 max-md:static max-md:w-full">
        <Button variant="darkFill" className="max-md:w-full">{t.cta} <Icon name="pdf" className="h-8 w-8" /></Button>
      </a>
    </div>
  );
  return (
    <section ref={ref} id="Installment">
      <div className="installment-trigger trigger relative flex min-h-screen items-stretch overflow-clip max-md:min-h-auto max-md:flex-col">
        <div className="installment-reveal-image absolute top-0 left-0 z-0 h-full w-[55vw] max-xl:w-1/2 max-lg:w-full max-md:relative max-md:h-auto max-md:w-full">
          <div className="relative h-full w-full max-md:h-[34rem]">
            <div className="reveal-image-zoom relative h-full w-full overflow-hidden">
              <img src="/home/installment/image.webp" alt="Installment plan" loading="lazy" decoding="async" className="installment-parallax absolute top-1/2 left-0 h-[calc(100%+20rem)] w-full -translate-y-1/2 object-cover max-lg:hidden max-md:relative max-md:h-[calc(100%+10rem)] max-md:translate-y-0" />
              <img src="/home/installment/image-t.webp" alt="Installment plan" loading="lazy" decoding="async" className="installment-parallax absolute top-1/2 left-0 hidden h-[calc(100%+20rem)] w-full -translate-y-1/2 object-cover max-lg:block max-md:relative max-md:-top-80 max-md:translate-y-40" />
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute top-0 right-0 h-full w-[45vw] bg-[radial-gradient(at_right_bottom,#3E562E,#2F3A26)] max-xl:w-1/2 max-lg:hidden" />
        <div className="installment-reveal-content relative z-1 flex w-full justify-end max-lg:px-10 max-md:hidden">
          <div className="wrapper flex justify-end py-20 max-xl:py-15 max-lg:px-0 max-lg:py-15">
            <div className="flex w-5/12 flex-col max-xl:w-1/2 max-lg:mt-120 max-lg:w-full max-lg:rounded-2xl max-lg:bg-[radial-gradient(at_right_bottom,#3E562E,#2F3A26)] max-lg:px-8 max-lg:py-8">
              <Panel />
            </div>
          </div>
        </div>
        <div className="installment-reveal-content hidden w-full max-md:block">
          <div className="bg-[radial-gradient(at_right_bottom,#3E562E,#2F3A26)] px-6 py-10">
            <Panel />
          </div>
        </div>
      </div>
    </section>
  );
}
