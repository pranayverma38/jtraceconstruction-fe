import type { Metadata } from "next";
import { OurTeamPage } from "@/components/pages/OurTeamPage";

export const metadata: Metadata = {
  title: "Our Team | J-Trace Construction",
  description: "Meet the leadership behind J-Trace Construction. Full team profiles are coming soon.",
};

export default function Page() {
  return <OurTeamPage />;
}
