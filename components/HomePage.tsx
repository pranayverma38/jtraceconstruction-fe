"use client";
import { Hero } from "./Hero";
import { Introduction } from "./Introduction";
import { Location, BusinessSpaces, Installment } from "./ImageSections";
import { Around } from "./Around";
import { BusinessSpacesOptions } from "./OptionVariants";
import { Roots } from "./Roots";
import { Horizontal } from "./Horizontal";
import { Footer } from "./Footer";
import { ApTransition } from "./stillform/ApTransition";
import { ResidenceTwo } from "./stillform/ResidenceTwo";

const SHOW_BUSINESS_SECTION = false;

export function HomePage() {
  return (
    <>
      <div className="overflow-x-clip">
        <Hero />
        <Introduction />
        <Location />
        <Around />
        {SHOW_BUSINESS_SECTION ? <BusinessSpaces /> : null}
        {SHOW_BUSINESS_SECTION ? <BusinessSpacesOptions /> : null}
        <Roots />
        <Horizontal />
        <Installment />
        <ApTransition />
        <ResidenceTwo />
      </div>
      <Footer />
    </>
  );
}
