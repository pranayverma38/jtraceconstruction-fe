import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "J-Trace Construction",
  description: "Whole-house remodels in Dallas, Fort Worth, Texas",
  // Keep the site out of search results until the client is ready to launch.
  // Remove this (and app/robots.ts) once J-Trace is ready to go live on Google.
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="lenis">
      <body className="antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
