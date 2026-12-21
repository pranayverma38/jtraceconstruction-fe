"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Icon } from "./Icon";

/**
 * Simple placeholder section: Traci is the only confirmed team member so far and she doesn't
 * want staff featured until photos are ready. Replace this with the full pinned-carousel team
 * reveal once real headshots/bios are approved.
 */
export function OurTeam() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".team-piece",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 75%" } },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="our-team" className="bg-pine-green text-cream relative w-full">
      <div className="wrapper flex flex-col items-center gap-10 py-28 text-center max-md:gap-8 max-md:py-20">
        <div className="team-piece border-cream/15 bg-cream/5 flex h-48 w-48 flex-col items-center justify-center gap-3 rounded-full border border-dashed max-md:h-36 max-md:w-36">
          <Icon name="logo_symbol" className="text-golden/60 h-10 w-10" />
          <p className="small text-cream/60 max-w-32 uppercase">Team photos coming soon</p>
        </div>
        <div className="team-piece flex flex-col items-center gap-2">
          <h2 className="font-editorialOld text-[clamp(2rem,4vw,3rem)]">Traci Flores</h2>
          <p className="detail text-cream-dark tracking-[0.12em] uppercase">President</p>
        </div>
      </div>
    </section>
  );
}
