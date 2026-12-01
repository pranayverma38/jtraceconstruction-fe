import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  title: "About the Investor | Belgrade Arbor",
  description: "Learn about Perose Property Group, the developer behind Belgrade Arbor and residential and commercial real estate projects across Serbia.",
};

export default function Page() {
  return <AboutPage />;
}
