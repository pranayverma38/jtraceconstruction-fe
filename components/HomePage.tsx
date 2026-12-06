"use client";
import { Hero } from "./Hero";
import { Introduction } from "./Introduction";
import { Location, BusinessSpaces } from "./ImageSections";
import { Around } from "./Around";
import { BusinessSpacesOptions } from "./OptionVariants";
import { Roots } from "./Roots";
import { Horizontal } from "./Horizontal";
import { Footer } from "./Footer";
import { GalleryZoom } from "./GalleryZoom";
import { ApTransition } from "./stillform/ApTransition";
import { ResidenceTwo } from "./stillform/ResidenceTwo";

const SHOW_BUSINESS_SECTION = false;
// "View from above" (pinned horizontal aerial). Flip to true to bring it back.
const SHOW_VIEW_FROM_ABOVE = false;
const SHOW_ROOTS_SECTION = false;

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
        {SHOW_ROOTS_SECTION ? <Roots /> : null}
        {SHOW_VIEW_FROM_ABOVE ? <Horizontal /> : null}
        <ApTransition />
        <ResidenceTwo />
        <GalleryZoom />
      </div>
      <Footer />
    </>
  );
}
