import type { gsap as G } from "gsap";

/** Shared "image section" choreography used by Location / Residences / BusinessSpaces / Amenities. */
export function bgSection(g: typeof G) {
  g.timeline({ scrollTrigger: { trigger: ".trigger", scrub: true } })
    .to(".background", { top: "+=20rem", ease: "power1.inOut" })
    .to(".portrait", { top: "+=10rem", ease: "power1.inOut" }, "<");

  g.timeline({ scrollTrigger: { trigger: ".trigger", start: "top 70%" } })
    .fromTo(".trigger", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.7, ease: "power2.inOut" }, 0)
    .fromTo(".background", { scale: 1.1 }, { scale: 1, duration: 1.7, ease: "power2.inOut" }, 0);

  g.fromTo(
    ".videoWrap",
    { clipPath: "inset(0% 100% 0% 0%)", scale: 1.1 },
    { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 1.2, delay: 1.3, ease: "power2.inOut", scrollTrigger: { trigger: ".videoWrap" } },
  );
}
