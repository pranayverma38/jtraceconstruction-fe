import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const workSans = localFont({
  src: [
    { path: "./fonts/7b11f7b6b8b2a51c-s.p.15emath8fyzqj.woff2", weight: "300 700", style: "normal" },
    { path: "./fonts/37118adc619b7803-s.p.31l30c9jv8unx.woff2", weight: "300 700", style: "normal" },
  ],
  variable: "--font-workSans",
  display: "swap",
});

const editorialOld = localFont({
  src: [
    { path: "./fonts/PPEditorialOld_Regular-s.p.2o3japg6ro1u5.otf", weight: "400", style: "normal" },
    { path: "./fonts/PPEditorialOld_Ultralight-s.p.0qfm77y2okvoq.otf", weight: "300", style: "normal" },
    { path: "./fonts/PPEditorialOld_UltralightItalic-s.p.017ni7e00fint.otf", weight: "300", style: "italic" },
  ],
  variable: "--font-editorialOld",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Belgrade Arbor | Residential & Business Complex in New Belgrade",
  description: "Premium apartments and business spaces in New Belgrade.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="lenis">
      <body className={`${workSans.variable} ${editorialOld.variable} antialiased`}>{children}</body>
    </html>
  );
}
