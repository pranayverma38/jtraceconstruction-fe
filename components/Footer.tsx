"use client";
import { useScope } from "@/lib/useScope";
import { M } from "@/lib/messages";
import { SHOW_ABOUT_INVESTOR_PAGE, SHOW_BUSINESS_SECTION, SHOW_FOOTER_3D_EXPERIENCE } from "@/lib/siteFlags";
import { SplitReveal } from "./SplitReveal";
import { NavLink } from "./NavLink";
import { ContactDetails } from "./ContactDetails";

const NAV = [
  { key: "home", href: "/" },
  { key: "3d", href: "#" },
  { key: "business", href: "/#BusinessSpaces" },
  { key: "retailSpaces", href: "/#BusinessSpacesOptions" },
  { key: "location", href: "/#Around" },
  { key: "contact", href: "/contact" },
  { key: "about", href: "/about-the-investor" },
] as const;

const VISIBLE_NAV = NAV.filter((link) => {
  if (!SHOW_FOOTER_3D_EXPERIENCE && link.key === "3d") return false;
  if (!SHOW_BUSINESS_SECTION && (link.key === "business" || link.key === "retailSpaces")) return false;
  if (!SHOW_ABOUT_INVESTOR_PAGE && link.key === "about") return false;
  return true;
});

export function Footer() {
  const f = M.Footer;
  const links = M.Header.links;

  const ref = useScope<HTMLElement>((g) => {
    g.from(".fadeElement", { opacity: 0, y: "1.5rem", duration: 0.9, stagger: 0.08, ease: "power2.out", scrollTrigger: { trigger: ".footer-card", start: "top 90%" } });
  });

  return (
    <footer ref={ref} id="footer" className="relative isolate flex min-h-svh w-full flex-col overflow-hidden bg-sand">
      {/* Background photo: shown as-is, no overlay, tint or filter */}
      <img
        src="/stillform/images/apartment-tour.webp"
        alt="Modern residence exterior at sunset"
        width={1672}
        height={941}
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-center max-md:object-[48%_center] select-none"
        loading="lazy"
        decoding="async"
      />

      {/* Brand, set in the sky */}
      <div className="wrapper pt-32 max-md:pt-28">
        <div className="text-black mix-blend-overlay font-editorialOld text-center text-[7.2vw] leading-[0.95] font-normal uppercase max-lg:text-[9vw] max-md:text-[10vw]">
          <SplitReveal as="span">{f.brand}</SplitReveal>
        </div>
      </div>

      {/* Light info card pinned to the bottom, full width */}
      <div className="wrapper mt-auto pt-16 pb-8 max-md:pt-10 max-md:pb-4">
        <div className="footer-card text-pine-green rounded-[2rem] border border-white bg-white/95 p-10 shadow-[0_12px_48px_rgba(46,58,38,0.14)] max-lg:p-8 max-md:rounded-[1.25rem] max-md:p-5">
          <ul className="flex flex-wrap gap-x-10 gap-y-3 max-md:gap-x-4 max-md:gap-y-2">
            {VISIBLE_NAV.map((l) => (
              <li key={l.key} className="fadeElement">
                <NavLink href={l.href} className="paragraph hover:text-golden font-normal uppercase transition-colors max-md:text-[0.72rem] max-md:tracking-wide">
                  {links[l.key]}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="fadeElement border-pine-green/15 mt-8 border-t pt-8 max-md:mt-5 max-md:pt-5">
            <ContactDetails
              className="flex flex-wrap gap-x-14 gap-y-6 space-y-0 max-md:grid max-md:grid-cols-2 max-md:gap-x-4 max-md:gap-y-4 max-md:[&>*]:min-w-0 max-md:[&>*:nth-child(1)]:order-1 max-md:[&>*:nth-child(3)]:order-2 max-md:[&>*:nth-child(2)]:order-3 max-md:[&>*:nth-child(2)]:col-span-2 max-md:[&>*:nth-child(4)]:order-4 max-md:[&>*:nth-child(4)]:col-span-2"
              labelClassName="text-golden max-md:text-[0.6rem] max-md:tracking-wider"
              valueClassName="text-pine-green break-words max-md:text-[0.8rem] hover:text-golden hover:opacity-100"
            />
          </div>

          <div className="fadeElement border-pine-green/15 mt-8 flex items-center justify-between gap-4 border-t pt-6 max-md:mt-6 max-md:flex-col-reverse max-md:items-start max-md:gap-3 max-md:pt-5">
            <div className="small text-pine-green/70 max-md:text-[0.6rem]">
              ©{new Date().getFullYear()} {f.brand}. {f.copyright}
            </div>
            <NavLink href="#" className="small hover:text-golden transition-colors max-md:text-[0.68rem]">
              {f.privacyPolicy}
            </NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
