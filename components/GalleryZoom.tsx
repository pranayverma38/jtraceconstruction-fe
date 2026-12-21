"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { GALLERY_CATEGORIES } from "@/lib/galleryManifest";
import { NavLink } from "./NavLink";
import { Icon } from "./Icon";

type Tile = {
  src: string;
  alt: string;
  className: string;
  /** Exit speed multiplier: >1 clears the screen sooner (nearer to the viewer). */
  speed: number;
  /** Entrance drift (% of own height) while the section scrolls into view. */
  drift: number;
  /** Shown on hover (desktop/web only). */
  title: string;
  location: string;
};

/**
 * Layout is authored on a 2000×1163 grid with ONE uniform gap (28 units) between every neighbouring photo:
 *   left column | centre column (top / feature / bottom) | right column
 * Positions are % of that box, so the gaps scale with the screen and never collapse.
 * Portrait screens (phones, portrait tablets) switch to a 390×796 grid with a uniform 12-unit gap:
 *   2×2 photos around the centre feature. Photos 3 and 4 are hidden there.
 */
const TILES: Tile[] = [
  // left column, tall (right edge sits 28 from the centre column)
  // NOTE: titles/locations are intentionally generic placeholders - the real project names and
  // neighborhoods have not been confirmed by Traci yet. Swap in real values once she approves them.
  { src: "/home/residences-options/1.webp", alt: "Residence interior", speed: 1.0, drift: 16, title: "Project 1", location: "Dallas, TX", className: "left-[11.85%] top-[9.29%] w-[21%] aspect-[0.665] portrait:left-[5.13%] portrait:top-[7.66%] portrait:w-[43.33%] portrait:aspect-[0.89]" },
  // left column, below the tall one (28 gap)
  { src: "/home/residences-options/7.webp", alt: "Residence kitchen", speed: 1.3, drift: 26, title: "Project 2", location: "Dallas, TX", className: "left-[14.85%] top-[66.03%] w-[18%] aspect-[1.259] portrait:left-[5.13%] portrait:top-[68.47%] portrait:w-[43.33%] portrait:aspect-[1]" },
  // above the feature (28 gap)
  { src: "/home/residences-options/4.webp", alt: "Residence detail", speed: 1.0, drift: 12, title: "Project 3", location: "Dallas, TX", className: "left-[34.25%] top-[3.27%] w-[31.5%] aspect-[1.909] portrait:left-[51.54%] portrait:top-[10.3%] portrait:w-[43.33%] portrait:aspect-[1]" },
  // below the feature (28 gap)
  { src: "/home/residences-options/10.webp", alt: "Residence living space", speed: 1.15, drift: 22, title: "Project 4", location: "Dallas, TX", className: "left-[34.25%] top-[68.27%] w-[31.5%] aspect-[1.881] portrait:hidden" },
  // right column, upper (28 from the feature)
  { src: "/home/residences-options/11.webp", alt: "Residence bedroom", speed: 1.1, drift: 14, title: "Project 5", location: "Dallas, TX", className: "left-[67.15%] top-[19.43%] w-[21%] aspect-[1.1] portrait:hidden" },
  // right column, lower (28 gap)
  { src: "/home/residences-options/9.webp", alt: "Residence exterior", speed: 1.35, drift: 28, title: "Project 6", location: "Dallas, TX", className: "left-[67.15%] top-[54.69%] w-[18%] aspect-[1.2] portrait:left-[51.54%] portrait:top-[68.47%] portrait:w-[43.33%] portrait:aspect-[0.89]" },
];

const FEATURE = {
  src: "/stillform/images/apartment-living.webp",
  alt: "Featured J-Trace residence",
  href: "/gallery",
  cta: "View Gallery",
};

/** Gallery room categories, kept in sync with the manifest generated from R2. */
const CATEGORIES = GALLERY_CATEGORIES;

export function GalleryZoom() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const stage = root.current!.querySelector<HTMLElement>(".gz-stage")!;
        const cluster = stage.querySelector<HTMLElement>(".gz-cluster")!;
        const feature = stage.querySelector<HTMLElement>(".gz-feature")!;
        const featureImg = feature.querySelector<HTMLElement>("img")!;
        const tiles = gsap.utils.toArray<HTMLElement>(".gz-tile", stage);

        // 1) Entrance parallax: while the section scrolls into view each photo drifts up from a different depth,
        //    settling exactly on the gapped grid the moment the pin begins.
        tiles.forEach((el, i) => {
          gsap.fromTo(
            el,
            { yPercent: TILES[i].drift },
            { yPercent: 0, ease: "none", scrollTrigger: { trigger: stage, start: "top bottom", end: "top top", scrub: 0.6 } },
          );
        });

        // 2) Pinned zoom: the camera pushes through the cluster.
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: "+=260%",
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        // Stage-space geometry of a tile (layout values, unaffected by transforms).
        const geo = (el: HTMLElement) => {
          const left = cluster.offsetLeft + el.offsetLeft;
          const top = cluster.offsetTop + el.offsetTop;
          return { left, top, right: left + el.offsetWidth, bottom: top + el.offsetHeight };
        };
        // Scale (about the viewport centre) at which a tile has fully left the frame.
        const clearScale = (el: HTMLElement) => {
          const cx = stage.clientWidth / 2;
          const cy = stage.clientHeight / 2;
          const g = geo(el);
          const dx = g.left > cx ? g.left - cx : g.right < cx ? cx - g.right : Infinity;
          const dy = g.top > cy ? g.top - cy : g.bottom < cy ? cy - g.bottom : Infinity;
          // An axis the tile straddles can never carry it out of frame, so it imposes no limit (Infinity).
          const sx = Number.isFinite(dx) ? cx / dx : Infinity;
          const sy = Number.isFinite(dy) ? cy / dy : Infinity;
          return Math.min(sx, sy) * 1.12;
        };

        // Every photo accelerates toward the viewer, nearer ones (higher `speed`) clearing the frame first,
        // so the layers peel away one after another instead of fading.
        tiles.forEach((el, i) => {
          tl.to(
            el,
            {
              scale: () => clearScale(el) * TILES[i].speed,
              transformOrigin: () => {
                const g = geo(el);
                return `${stage.clientWidth / 2 - g.left}px ${stage.clientHeight / 2 - g.top}px`;
              },
              duration: 1,
              ease: "power2.in",
            },
            0,
          );
        });

        // Centre photo pushes out to fill the viewport while its image settles (counter-zoom = depth).
        tl.to(
          feature,
          {
            // +1% bleed: offsetWidth/Height are rounded, which can leave a 1px sliver at the edge
            scale: () => Math.max(stage.clientWidth / feature.offsetWidth, stage.clientHeight / feature.offsetHeight) * 1.01,
            borderRadius: 0,
            duration: 1,
            ease: "power2.inOut",
          },
          0,
        );
        tl.fromTo(featureImg, { scale: 1.28 }, { scale: 1, duration: 1, ease: "power2.out" }, 0);

        // Finale: soft dim + button fade up over the full-screen photo.
        tl.fromTo(".gz-shade", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.72);
        tl.fromTo(".gz-caption > *", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, 0.88);
        // Hold the finished frame briefly before the pin releases.
        tl.to({}, { duration: 0.2 });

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

      <div data-hide-gallery-cta className="gz-stage relative h-svh w-full overflow-hidden">
        {/* Fixed-aspect box (≈1.72:1) that scales to fit the viewport, so the photos keep their relative
            positions and can never overlap on wide or short screens. Portrait screens use a 0.49:1 box. */}
        <div className="gz-cluster absolute inset-0 m-auto h-[min(84svh,calc(92vw/1.72))] w-[min(92vw,calc(84svh*1.72))] portrait:h-[min(100svh,calc(100vw/0.49))] portrait:w-[min(100vw,calc(100svh*0.49))]">
          {TILES.map((t) => (
            // Web-only hover: the frame clips a scaled-up image (so the zoom stays inside the card) and
            // reveals the project name/location beneath it. `.gz-tile` keeps driving the scroll animations below.
            <div key={t.src} className={cn("gz-tile group absolute overflow-hidden rounded-2xl", t.className)}>
              <img
                src={t.src}
                alt={t.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover select-none transition-transform duration-500 ease-out lg:group-hover:scale-110"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-2 flex-col gap-0.5 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-4 pt-10 pb-3 opacity-0 transition-all duration-500 ease-out lg:flex lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                <p className="font-sans text-xs font-medium tracking-[0.04em] text-white uppercase">{t.title}</p>
                <p className="font-sans text-[11px] tracking-[0.03em] text-white/70">{t.location}</p>
              </div>
            </div>
          ))}

          <div className="gz-feature absolute top-1/2 left-1/2 aspect-[1.703] w-[31.5%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl portrait:w-[52%] portrait:aspect-[3/4]">
            <img src={FEATURE.src} alt={FEATURE.alt} loading="lazy" decoding="async" className="h-full w-full object-cover select-none" />
          </div>
        </div>

        {/* Subtle dim so the text reads over the full-screen photo (animation only; reduced-motion keeps the plain layout) */}
        <div className="gz-shade pointer-events-none absolute inset-0 bg-black/30 opacity-0 motion-reduce:hidden" />
        <div className="gz-caption pointer-events-none absolute inset-0 flex items-center justify-between gap-10 px-12 motion-reduce:items-end motion-reduce:pb-8 max-md:flex-col max-md:justify-end max-md:gap-6 max-md:px-6 max-md:pb-10">
          {/* Left: plain large white text, vertically centred - deliberately not styled as a button */}
          <NavLink
            href={FEATURE.href}
            className="font-editorialOld pointer-events-auto text-[3.4vw] leading-[0.95] text-white uppercase opacity-0 transition-opacity hover:opacity-80 max-lg:text-[5.5vw] max-md:text-[8vw] motion-reduce:opacity-100"
          >
            {FEATURE.cta}
          </NavLink>

          {/* Right: category links straight into the gallery, filtered to that room */}
          <nav
            aria-label="Gallery categories"
            className="flex flex-col items-end gap-6 opacity-0 max-md:w-full max-md:items-stretch max-md:gap-0 max-md:divide-y max-md:divide-white/25 motion-reduce:opacity-100"
          >
            {CATEGORIES.map((c) => (
              <NavLink
                key={c}
                href={`/gallery?category=${encodeURIComponent(c)}`}
                className="font-sans group pointer-events-auto inline-flex items-center gap-4 text-[1.5vw] font-normal tracking-[0.03em] text-white uppercase transition-opacity max-lg:text-[2.1vw] max-md:w-full max-md:justify-between max-md:py-3 max-md:text-[4.4vw] max-md:active:opacity-70"
              >
                <span className="relative block overflow-hidden">
                  <span className="block transition-transform duration-400 ease-out group-hover:-translate-y-full">{c}</span>
                  <span aria-hidden className="absolute top-full left-0 block transition-transform duration-400 ease-out group-hover:-translate-y-full">
                    {c}
                  </span>
                </span>
                <Icon name="arrow_right" className="h-[1.6vw] w-[4.2vw] shrink-0 text-white transition-transform duration-400 ease-out group-hover:translate-x-2 max-lg:h-4 max-lg:w-9 max-md:h-4 max-md:w-8" />
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
