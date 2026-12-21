import type { Metadata } from "next";
import { ProcessPage } from "@/components/pages/ProcessPage";

export const metadata: Metadata = { title: "Our Process | J-Trace Construction" };

export default function Page() {
  return <ProcessPage />;
}
