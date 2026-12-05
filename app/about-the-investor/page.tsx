import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutPage } from "@/components/pages/AboutPage";
import { SHOW_ABOUT_INVESTOR_PAGE } from "@/lib/siteFlags";

export const metadata: Metadata = {
  title: "About the Investor | JTrace Construction",
  description: "Learn about Perose Property Group, the developer behind JTrace Construction and residential and commercial real estate projects across Serbia.",
};

export default function Page() {
  if (!SHOW_ABOUT_INVESTOR_PAGE) notFound();
  return <AboutPage />;
}
