import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactPage } from "@/components/pages/ContactPage";

export const metadata: Metadata = { title: "Contact | JTrace Construction" };

export default function Page() {
  return (
    <Suspense fallback={null}>
      <ContactPage />
    </Suspense>
  );
}
