import type { Metadata } from "next";
import { AboutUsPage } from "@/components/pages/AboutUsPage";

export const metadata: Metadata = {
  title: "About Us | J-Trace Construction",
  description:
    "Meet J-Trace Construction — a Dallas whole-house remodeling company led by Traci Flores, building in Highland Park, University Park and Preston Hollow for over 13 years.",
};

export default function Page() {
  return <AboutUsPage />;
}
