import type { Metadata } from "next";
import { OurTeamPage } from "@/components/pages/OurTeamPage";

export const metadata: Metadata = {
  title: "Our Team | JTrace Construction",
  description: "Meet the team behind JTrace Construction — the leaders, architects, and managers delivering exceptional craftsmanship on every project.",
};

export default function Page() {
  return <OurTeamPage />;
}
