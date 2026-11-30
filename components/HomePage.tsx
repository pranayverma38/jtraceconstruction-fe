"use client";
import { SmoothScroll } from "./SmoothScroll";
import { MenuProvider } from "./MenuContext";
import { Header } from "./Header";
import { CursorTrail } from "./CursorTrail";
import { Hero } from "./Hero";
import { Introduction } from "./Introduction";
import { Location, Residences, BusinessSpaces, Amenities, Installment } from "./ImageSections";
import { Around } from "./Around";
import { ResidenceOptions, BusinessSpacesOptions, AmenitiesOptions } from "./OptionSections";
import { Roots } from "./Roots";
import { Horizontal } from "./Horizontal";
import { Footer } from "./Footer";

export function HomePage() {
  return (
    <SmoothScroll>
      <MenuProvider>
        <Header />
        <CursorTrail />
        <main className="min-h-screen w-full">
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
          </div>
          <Footer />
        </main>
      </MenuProvider>
    </SmoothScroll>
  );
}
