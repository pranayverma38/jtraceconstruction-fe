import type { Metadata } from "next";
import { TestimonialsPage } from "@/components/pages/TestimonialsPage";

export const metadata: Metadata = { title: "Testimonials | J-Trace Construction" };

export default function Page() {
  return <TestimonialsPage />;
}
