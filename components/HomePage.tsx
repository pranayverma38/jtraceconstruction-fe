"use client";
import { Hero } from "./Hero";
import dynamic from "next/dynamic";
import { SHOW_HOME_INTRODUCTION } from "@/lib/siteFlags";
import { BusinessSpaces } from "./ImageSections";
import { Around } from "./Around";
import { BusinessSpacesOptions } from "./OptionVariants";
import { Roots } from "./Roots";
import { Horizontal } from "./Horizontal";
import { Footer } from "./Footer";
import { GalleryZoom } from "./GalleryZoom";
import { ApTransition } from "./stillform/ApTransition";
import { ResidenceTwo } from "./stillform/ResidenceTwo";

// Loaded lazily so that, when disabled, neither its JS nor its images are fetched.
const Introduction = dynamic(() => import("./Introduction").then((m) => m.Introduction));

const SHOW_BUSINESS_SECTION = false;
// "View from above" (pinned horizontal aerial). Flip to true to bring it back.
const SHOW_VIEW_FROM_ABOVE = false;
const SHOW_ROOTS_SECTION = false;

export function HomePage() {
  return (
    <>
      <div className="overflow-x-clip">
        <Hero />
        {SHOW_HOME_INTRODUCTION ? <Introduction /> : null}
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
