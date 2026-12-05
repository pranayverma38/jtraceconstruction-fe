import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  title: "About the Investor | JTrace Construction",
  description: "Learn about Perose Property Group, the developer behind JTrace Construction and residential and commercial real estate projects across Serbia.",
};

export default function Page() {
  return <AboutPage />;
}
