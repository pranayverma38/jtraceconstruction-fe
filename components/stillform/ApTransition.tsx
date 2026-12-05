"use client";
import { gsap, useGSAP } from "@/lib/gsap";
import { useRef } from "react";
import { textReveal01 } from "@/lib/stillReveal";

// vh stops (not %) so the ramp is identical on mobile's 80vh and desktop's 160vh section.
// It is see-through at the top of the 50vh that overlaps the section above and reaches solid white exactly where that section ends, so there is no visible seam.
const WASH_MASK =
  "linear-gradient(to bottom, rgba(0,0,0,0) 0vh, rgba(0,0,0,0.2) 18vh, rgba(0,0,0,0.55) 33vh, rgba(0,0,0,0.9) 44vh, #000 50vh)";

// Clouds never reach full opacity, and each image fades out at its bottom edge, so the
// section above keeps showing through instead of being covered by a solid white mass.
const CLOUD_MAX = [0.85, 0.75];
const CLOUD_FADE = "linear-gradient(to bottom, #000 0%, #000 55%, transparent 100%)";
// Aspect ratios (h/w) of the cloud PNGs, which row counts as their top edge (fraction of height; 0 = image top, so nothing peeks in early), and a small
// extra delay so the front cloud trails the back one.
const CLOUD_RATIO = [550 / 1440, 900 / 1440];
const CLOUD_EDGE = 0;
const CLOUD_LAG = [0.04, 0];
const cloudStyle = { WebkitMaskImage: CLOUD_FADE, maskImage: CLOUD_FADE };

/** "Not every space needs to be grand." — clouds rise over the previous section, a white wash fades in, then the heading reveals. */
export function ApTransition() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const clouds = gsap.utils.toArray<HTMLImageElement>(root.querySelectorAll(".ap-transition-cloud"));
      const wash = root.querySelector(".ap-transition-wash");
      const copy = root.querySelector(".ap-transition-copy");
      const solid = root.querySelector(".ap-transition-solid");
      const cleanupText = textReveal01(root);

      // Where the visible (soft) top edge of a cloud sits inside the section when its transform is 0.
      // Uses layout offsets + the image's known aspect ratio, so it doesn't depend on the image having loaded.
      const edgeInSection = (img: HTMLImageElement, i: number) => {
        const box = img.offsetParent as HTMLElement;
        return box.offsetTop + img.offsetTop + img.clientWidth * CLOUD_RATIO[i] * CLOUD_EDGE;
      };
      // Section-top positions (as a fraction of viewport height) that the stages are keyed to.
      // 1) START: previous section's bottom edge reaches the bottom of the screen -> it has been fully seen.
      // 2) RISE:  cloud edge climbs from below the screen to 20% up from the bottom.
      // 3) END:   clouds + wash cover the screen and the heading is revealed.
      const START = 0.5, RISE_END = 0.3, END = -0.1;
      const vh = () => window.innerHeight;
      const startY = (img: HTMLImageElement, i: number) => vh() * (1 + CLOUD_LAG[i] - START) - edgeInSection(img, i);
      const endY = (img: HTMLImageElement, i: number) => vh() * (-0.2 - END) - edgeInSection(img, i);

      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start: `top ${START * 100}%`, end: `top ${END * 100}%`, scrub: 0.8, invalidateOnRefresh: true },
      });
      const rise = (START - RISE_END) / (START - END); // share of the scrub spent on stage 2
      clouds.forEach((img, i) => {
        // Held just below the screen while scrolling normally (the section's own scroll lifts it into view
        // = stage 2), then pushed up faster than the page for stage 3.
        tl.set(img, { opacity: CLOUD_MAX[i] }, 0)
          .fromTo(img, { y: () => startY(img, i) }, { y: () => startY(img, i), ease: "none", duration: rise }, 0)
          .to(img, { y: () => endY(img, i), ease: "none", duration: 1 - rise }, rise);
      });
      // Mobile/tablet only (hidden on desk): the clouds are short there, so a solid white layer under them
      // fades in over the overlap and the previous section is fully gone by the time the heading shows.
      if (solid) tl.fromTo(solid, { opacity: 0 }, { opacity: 1, ease: "none", duration: (1 - rise) * 0.35 }, rise + (1 - rise) * 0.4);
      tl.fromTo(wash, { opacity: 0 }, { opacity: 1, ease: "none", duration: 0.3 }, rise + (1 - rise) * 0.35)
        .fromTo(copy, { y: 36, opacity: 0 }, { y: 0, opacity: 1, ease: "power3.out", duration: 0.35 }, rise + (1 - rise) * 0.7);
      return cleanupText;
    },
    { scope: ref, revertOnUpdate: true },
  );

  return (
    <section
      ref={ref}
      className="ap-transition still-scope relative z-30 -mt-[50vh] h-[var(--h-m)] w-full overflow-x-clip bg-transparent text-[#2A2725] desk:h-[var(--h-d)]"
      style={{ ["--h-d" as string]: "160vh", ["--h-m" as string]: "80vh" }}
      aria-label="Transition from villa to apartment"
    >
      <div
        aria-hidden="true"
        className="ap-transition-wash pointer-events-none absolute inset-x-0 bottom-0 top-0 z-[35] bg-white opacity-0"
        style={{ WebkitMaskImage: WASH_MASK, maskImage: WASH_MASK }}
      />
      <div aria-hidden="true" className="ap-transition-solid pointer-events-none absolute inset-x-0 top-0 z-[25] h-[50vh] bg-white opacity-0 desk:hidden" />
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-[-42vh] tab:top-[-52vh] z-30 h-[112vh] w-full">
        <img src="/stillform/images/cloud-1-cropped.webp" alt="" className="ap-transition-cloud absolute left-0 top-[25%] h-auto w-full max-w-none opacity-0 desk:top-0" style={cloudStyle} />
        <img src="/stillform/images/cloud-2-full.webp" alt="" className="ap-transition-cloud absolute left-0 top-[20%] h-auto w-full max-w-none opacity-0 desk:top-[8%]" style={cloudStyle} />
      </div>
      <div className="sticky top-0 z-40 flex h-[100svh] w-full items-center justify-center px-6 desk:h-screen">
        <div className="ap-transition-copy flex flex-col items-center text-center opacity-0">
          <p className="mb-4 text-[10px] uppercase tracking-[0.24em] desk:mb-5 desk:text-xs">Residence 02</p>
          <h2
            data-reveal-01=""
            data-reveal-local=""
            data-scroll=""
            data-duration="1"
            data-stagger="0.02"
            className="ap-transition-heading max-w-[15ch] font-still-serif text-[clamp(36px,9vw,128px)] leading-[94%]"
          >
            Not every space
            <br />
            needs to be grand.
          </h2>
        </div>
      </div>
    </section>
  );
}
