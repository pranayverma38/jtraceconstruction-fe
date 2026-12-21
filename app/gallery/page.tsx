import type { Metadata } from "next";
import { GalleryPage } from "@/components/pages/GalleryPage";

export const metadata: Metadata = {
  title: "Gallery | J-Trace Construction",
  description: "Browse the interiors and details that define a J-Trace home, grouped by room: Living, Bathroom, Exterior, Dining, Bedroom, Kitchen and Details.",
};

export default function Page() {
  return <GalleryPage />;
}
