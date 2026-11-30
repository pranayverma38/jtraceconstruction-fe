"use client";
import { ScrollTrigger } from "@/lib/gsap";
import { useScope } from "@/lib/useScope";
import { Home } from "@/lib/messages";

const range = () => {
  if (window.matchMedia("(max-width: 600px)").matches) return { start: 0.22, end: 0.78 };
  if (window.matchMedia("(max-width: 1120px)").matches) return { start: 0.15, end: 0.85 };
  return { start: 0, end: 1 };
};

/** Pinned horizontal "view from above": the 3342px wide aerial pans while three cloud layers drift at different speeds. */
export function Horizontal() {
  const ref = useScope<HTMLElement>((g, Split) => {
    const split = new Split(".heading", { type: "words, chars" });
    const img = document.querySelector<HTMLImageElement>(".horizontal-image");
    if (!img) return;
    const xFor = (f: number) => -(img.scrollWidth - window.innerWidth) * f;
    const sizeMarkers = () => {
      const m = document.querySelector<HTMLElement>(".horizontal-markers");
      if (m) m.style.width = `${img.scrollWidth}px`;
    };
    sizeMarkers();
    g.set(split.chars, { opacity: 0, y: "15%", filter: "blur(10px)" });
    g.to(split.chars, { opacity: 1, y: "0%", filter: "blur(0px)", duration: 0.6, stagger: 0.04, ease: "power1.out", scrollTrigger: { trigger: ".trigger", start: "top 80%" } });
    g.to(".reveal", { width: "0%", ease: "power1.inOut", duration: 1, scrollTrigger: { trigger: ".trigger", start: "top 70%" } });

    const tl = g.timeline({
      scrollTrigger: {
        trigger: ".trigger",
        start: "top top",
        end: () => `+=${2 * (img.scrollWidth - window.innerWidth)}`,
        scrub: true,
        pin: true,
        invalidateOnRefresh: true,
        onRefresh: sizeMarkers,
      },
    });
    if (!(img.complete && img.naturalWidth !== 0)) {
      img.addEventListener("load", () => { sizeMarkers(); ScrollTrigger.refresh(); }, { once: true });
    }
    tl.fromTo([".horizontal-image", ".horizontal-markers"], { x: () => xFor(range().start) }, { x: () => xFor(range().end), ease: "power1.inOut", duration: 1 }, 0)
      .to(".cloud1", { left: "-=10%", ease: "power1.inOut", duration: 1 }, 0)
      .to(".cloud2", { left: "-=20%", ease: "power1.inOut", duration: 1 }, 0)
      .to(".cloud3", { left: "-=30%", ease: "power1.inOut", duration: 1 }, 0)
      .to(".heading", { left: "-=10%", ease: "power1.inOut", duration: 1 }, 0)
      .to(split.chars, { opacity: 0, scale: 0.7, filter: "blur(10px)", stagger: 0.04, ease: "power1.inOut", duration: 0.4 }, 0.3);
  });

  return (
    <section ref={ref} id="Horizontal" className="horizontal relative z-1 overflow-clip">
      <div className="trigger relative flex h-screen w-full items-center">
        <div className="bg-vanilla reveal absolute top-0 left-0 z-10 h-full w-1/2" />
        <div className="bg-vanilla reveal absolute top-0 right-0 z-10 h-full w-1/2" />
        <img src="/home/horizontal/horizontal.webp" alt="Horizontal" className="horizontal-image h-full w-auto max-w-none object-cover will-change-transform" loading="lazy" decoding="async" />
        <div className="horizontal-markers pointer-events-none absolute top-0 left-0 z-20 h-full will-change-transform">
          <div className="absolute left-1/2 h-full w-[42%] -translate-x-1/2 -translate-y-10">
            <span className="heading-1 text-sand absolute top-1/2 left-0 -translate-y-1/2 uppercase">A</span>
            <span className="heading-1 text-sand absolute top-1/2 right-0 -translate-y-1/2 uppercase">B</span>
          </div>
          <img src="/home/horizontal/1.webp" alt="Cloud" width={1580} height={1580} className="cloud1 absolute bottom-0 left-0 h-auto w-395 max-w-none -translate-x-1/2 translate-y-1/2 object-cover max-xl:left-1/10 max-xl:w-350 max-lg:left-1/5 max-lg:w-220 max-md:w-180" />
          <img src="/home/horizontal/2.webp" alt="Cloud" width={2217} height={2217} className="cloud2 absolute bottom-0 left-1/2 h-auto w-550 max-w-none -translate-x-1/2 translate-y-1/2 object-cover max-xl:w-450 max-lg:w-280 max-md:bottom-1/4 max-md:w-220" />
          <img src="/home/horizontal/3.webp" alt="Cloud" width={1858} height={1858} className="cloud3 absolute top-0 right-0 h-auto w-465 max-w-none translate-x-1/2 -translate-y-1/2 object-cover max-xl:w-400 max-lg:w-250 max-md:w-200" />
        </div>
        <div className="absolute inset-0 h-screen w-full">
          <h2 className="heading text-sand hero absolute top-40 left-1/2 w-full -translate-x-1/2 text-center uppercase max-xl:top-30 max-xl:text-[7.5rem] max-lg:text-[4.25rem] max-md:top-16 max-md:text-[3.25rem]">{Home.Horizontal.heading}</h2>
        </div>
      </div>
    </section>
  );
}
