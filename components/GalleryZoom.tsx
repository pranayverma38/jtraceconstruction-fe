"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type Tile = { src: string; alt: string; className: string; zoom: number };

/**
 * Six supporting photos packed tightly around the centre photo (mixed portrait/landscape).
 * `zoom` = final scale (outer photos zoom at different rates).
 * Desktop/landscape positions come first; `portrait:` overrides give a compact stack for phones and portrait tablets.
 */
const TILES: Tile[] = [
  // tall left
  { src: "/home/residences-options/1.webp", alt: "Residence interior", zoom: 5, className: "left-[11%] top-[19%] w-[17.7%] aspect-[2/3] portrait:left-[5%] portrait:top-[15%] portrait:w-[42%] portrait:aspect-[1.15]" },
  // left, below the tall one
  { src: "/home/residences-options/7.webp", alt: "Residence kitchen", zoom: 6, className: "left-[12.2%] top-[65.5%] w-[17.7%] aspect-[1.26] portrait:left-[5%] portrait:top-[70%] portrait:w-[42%] portrait:aspect-[1.25]" },
  // top centre
  { src: "/home/residences-options/4.webp", alt: "Residence detail", zoom: 4.5, className: "left-[38.7%] top-[5%] w-[25.2%] aspect-[1.62] portrait:left-[52%] portrait:top-[9%] portrait:w-[43%] portrait:aspect-[1.3]" },
  // bottom centre
  { src: "/home/residences-options/10.webp", alt: "Residence living space", zoom: 6, className: "left-[34.3%] top-[69.5%] w-[26.5%] aspect-[1.56] portrait:hidden" },
  // right, upper
  { src: "/home/residences-options/11.webp", alt: "Residence bedroom", zoom: 5, className: "left-[68.4%] top-[13%] w-[24%] aspect-[1.29] portrait:hidden" },
  // right, lower
  { src: "/home/residences-options/9.webp", alt: "Residence exterior", zoom: 7, className: "left-[72.2%] top-[55%] w-[18.9%] aspect-[1.22] portrait:left-[54%] portrait:top-[68%] portrait:w-[41%] portrait:aspect-[0.9]" },
];

const FEATURE = {
  src: "/stillform/images/apartment-living.webp",
  alt: "Featured J-Trace residence",
  // Placeholder: point this at the real gallery page/route once it exists.
  href: "#",
  cta: "View Gallery",
};

export function GalleryZoom() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const stage = root.current!.querySelector<HTMLElement>(".gz-stage")!;
        const cluster = stage.querySelector<HTMLElement>(".gz-cluster")!;
        const feature = stage.querySelector<HTMLElement>(".gz-feature")!;
        const tiles = gsap.utils.toArray<HTMLElement>(".gz-tile", stage);

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: "+=220%",
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        // Outer tiles scale about the viewport centre, each at its own rate, then slip out of frame.
        tiles.forEach((el, i) => {
          tl.to(
            el,
            {
              scale: TILES[i].zoom,
              transformOrigin: () => `${stage.clientWidth / 2 - cluster.offsetLeft - el.offsetLeft}px ${stage.clientHeight / 2 - cluster.offsetTop - el.offsetTop}px`,
              duration: 1,
              ease: "power1.in",
            },
            0,
          ).to(el, { opacity: 0, duration: 0.25 }, 0.75);
        });

        // Centre photo grows until it covers the viewport.
        tl.to(
          feature,
          {
            scale: () => Math.max(stage.clientWidth / feature.offsetWidth, stage.clientHeight / feature.offsetHeight),
            borderRadius: 0,
            duration: 1,
            ease: "power2.inOut",
          },
          0,
        );

        // Finale: gradient + caption fade up over the full-screen photo.
        tl.fromTo(".gz-shade", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.7);
        tl.fromTo(".gz-caption > *", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 0.85);
        // Hold the finished frame briefly before the pin releases.
        tl.to({}, { duration: 0.25 });

        return () => ScrollTrigger.getAll().forEach((t) => t.trigger === stage && t.kill());
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="Gallery" className="bg-sand text-pine-green relative">
      <div className="wrapper pt-32 pb-20 max-md:pt-20 max-md:pb-12">
        <p className="menu text-golden mb-6 uppercase">Gallery</p>
        <h2 className="font-editorialOld max-w-4xl text-[5vw] leading-[1.02] uppercase max-lg:text-[8vw] max-md:text-[11vw]">
          Spaces built to be lived in
        </h2>
        <p className="paragraph text-pine-green/80 mt-6 max-w-xl">
          A glimpse of the interiors and details that define a J-Trace home. Keep scrolling to step inside.
        </p>
      </div>

      <div className="gz-stage relative h-svh w-full overflow-hidden">
        {/* Fixed-aspect box (1.72:1) that scales to fit the viewport, so the photos keep their relative
            positions and can never overlap on wide or short screens. Portrait screens use a 0.49:1 box. */}
        <div className="gz-cluster absolute inset-0 m-auto h-[min(86svh,calc(94vw/1.72))] w-[min(94vw,calc(86svh*1.72))] portrait:h-[min(100svh,calc(100vw/0.49))] portrait:w-[min(100vw,calc(100svh*0.49))]">
          {TILES.map((t) => (
            <img
              key={t.src}
              src={t.src}
              alt={t.alt}
              loading="lazy"
              decoding="async"
              className={cn("gz-tile absolute rounded-2xl object-cover will-change-transform select-none", t.className)}
            />
          ))}

          <div className="gz-feature absolute top-1/2 left-1/2 aspect-[1.7] w-[31.5%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl will-change-transform portrait:w-[52%] portrait:aspect-[3/4]">
            <img src={FEATURE.src} alt={FEATURE.alt} loading="lazy" decoding="async" className="h-full w-full object-cover select-none" />
          </div>
        </div>

        {/* Subtle dim so the button reads over the full-screen photo (animation only; reduced-motion keeps the plain layout) */}
        <div className="gz-shade pointer-events-none absolute inset-0 bg-black/30 opacity-0 motion-reduce:hidden" />
        <div className="gz-caption pointer-events-none absolute inset-0 flex items-center justify-center motion-reduce:items-end motion-reduce:pb-10">
          <a
            href={FEATURE.href}
            className="menu pointer-events-auto inline-flex h-14 items-center rounded-full border border-white/80 bg-white/10 px-9 text-white uppercase opacity-0 backdrop-blur-sm transition-colors hover:bg-white hover:text-black max-md:h-12 max-md:px-7 motion-reduce:border-pine-green motion-reduce:bg-transparent motion-reduce:text-pine-green motion-reduce:opacity-100 motion-reduce:hover:bg-pine-green motion-reduce:hover:text-white"
          >
            {FEATURE.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
