"use client";
import { Hero } from "./Hero";
import { Introduction } from "./Introduction";
import { Location, Residences, BusinessSpaces, Amenities, Installment } from "./ImageSections";
import { Around } from "./Around";
import { ResidenceOptions, BusinessSpacesOptions, AmenitiesOptions } from "./OptionVariants";
import { Roots } from "./Roots";
import { Horizontal } from "./Horizontal";
import { Footer } from "./Footer";
import { ApTransition } from "./stillform/ApTransition";
import { ResidenceTwo } from "./stillform/ResidenceTwo";
import { ResidenceTour } from "./stillform/ResidenceTour";

export function HomePage() {
  return (
    <>
      <div className="overflow-x-clip">
        <Hero />
        <Introduction />
        <Location />
        <Around />
        <Residences />
        <ResidenceOptions />
        <BusinessSpaces />
        <BusinessSpacesOptions />
        <Roots />
        <Amenities />
        <AmenitiesOptions />
        <Horizontal />
        <Installment />
        <ApTransition />
        <ResidenceTwo />
        <ResidenceTour />
      </div>
      <Footer />
    </>
  );
}
