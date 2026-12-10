"use client";
import { Footer } from "@/components/Footer";
import { OurTeam } from "@/components/OurTeam";
import { SplitReveal } from "@/components/SplitReveal";

export function OurTeamPage() {
  return (
    <>
      <section className="bg-pine-green text-cream relative overflow-hidden">
        <div className="wrapper pt-40 pb-20 max-md:pt-28 max-md:pb-14">
          <SplitReveal as="p" className="small text-golden tracking-[0.3em] uppercase">
            Our Team
          </SplitReveal>
          <SplitReveal as="h1" className="heading-1 mt-4 max-w-3xl uppercase">
            The people behind every J-Trace project
          </SplitReveal>
          <SplitReveal as="p" type="paragraph" triggerVars={{ start: "top bottom" }} className="paragraph text-cream/70 mt-8 max-w-xl">
            A small, dedicated team of builders, designers, and client partners working together to bring exceptional craftsmanship to every home we touch.
          </SplitReveal>
        </div>
      </section>
      <OurTeam />
      <Footer />
    </>
  );
}
