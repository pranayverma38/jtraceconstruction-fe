"use client";
import { useScope } from "@/lib/useScope";
import { M } from "@/lib/messages";
import { SplitReveal } from "./SplitReveal";
import { NavLink } from "./NavLink";
import { ContactDetails } from "./ContactDetails";

const SHOW_BUSINESS_SECTION = false;

const NAV = [
  { key: "home", href: "/" },
  { key: "3d", href: "#" },
  { key: "business", href: "/#BusinessSpaces" },
  { key: "retailSpaces", href: "/#BusinessSpacesOptions" },
  { key: "location", href: "/#Around" },
  { key: "contact", href: "/contact" },
  { key: "about", href: "/about-the-investor" },
] as const;

const VISIBLE_NAV = NAV.filter((link) => SHOW_BUSINESS_SECTION || (link.key !== "business" && link.key !== "retailSpaces"));

export function Footer() {
  const f = M.Footer;
  const links = M.Header.links;

  const ref = useScope<HTMLElement>((g) => {
    g.from(".fadeElement", { opacity: 0, y: "2rem", x: "-2rem", duration: 1, stagger: 0.1, scrollTrigger: { trigger: ".wrapper" } });
    g.to(".front", { y: "6rem", scrollTrigger: { trigger: ".scroller", start: "top bottom", end: "bottom bottom", scrub: true } });
  });

  return (
    <footer ref={ref} id="footer" className="relative overflow-hidden bg-[#171411]">
      <div className="scroller pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
        <img
          src="/stillform/images/apartment-tour.webp"
          alt="Modern residence exterior at sunset"
          width={1280}
          height={720}
          className="front absolute inset-x-0 -top-56 -bottom-24 h-[calc(100%+20rem)] w-full scale-115 object-cover object-center max-md:-top-40 max-md:-bottom-20 max-md:h-[calc(100%+15rem)] max-md:scale-120 max-md:object-[58%_center]"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,12,10,0.72)_0%,rgba(15,12,10,0.56)_34%,rgba(15,12,10,0.78)_68%,rgba(15,12,10,0.96)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(216,174,96,0.20),transparent_38%)]" />
      </div>
      <div className="wrapper relative z-10 pt-25 pb-60 max-lg:pb-48 max-md:pb-36">
        <div className="content text-cream rounded-[2rem] border border-white/12 bg-black/40 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-md max-md:rounded-[1.5rem] max-md:p-6">
          <div className="flex gap-5 max-2xl:gap-15 max-lg:flex-wrap max-lg:justify-start max-lg:gap-5 max-lg:gap-y-22 max-md:gap-y-12!">
            <div className="w-1/6 max-lg:w-1/3 max-md:flex max-md:w-full max-md:flex-col max-md:items-center">
              <ul className="space-y-3">
                {VISIBLE_NAV.map((l) => (
                  <li key={l.key} className="fadeElement max-md:text-center">
                    <NavLink href={l.href} className="text-cream hover:text-green paragraph font-normal uppercase transition">{links[l.key]}</NavLink>
                  </li>
                ))}
              </ul>
              <NavLink href="#" className="text-cream paragraph fadeElement hover:text-green mt-10 inline-block font-normal max-md:mt-4">{f.privacyPolicy}</NavLink>
            </div>
            <div className="w-1/12 max-2xl:hidden" />
            <div className="w-1/3 max-lg:w-5/12 max-md:w-full">
              {f.disclaimer ? <SplitReveal as="p" type="paragraph" className="small">{f.disclaimer}</SplitReveal> : null}
              <div className={`${f.disclaimer ? "mt-6" : ""} flex flex-col max-sm:w-2/3`}>
                {f.contact ? <SplitReveal as="span">{f.contact}</SplitReveal> : null}
                <div className={f.contact ? "mt-4" : ""}>
                  <ContactDetails labelClassName="text-golden" valueClassName="text-golden" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-15 left-0 z-10 w-full max-md:bottom-10">
        <div className="wrapper flex items-end justify-between max-lg:flex-col-reverse max-lg:items-center max-lg:gap-5">
          <div className="small text-cream w-1/6 drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)] max-lg:w-full max-lg:text-center max-md:text-[0.625rem]">©{new Date().getFullYear()}. {f.copyright}</div>
          <div className="heading-1 text-cream w-7/12 text-right font-light uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)] max-xl:w-2/3 max-lg:w-full max-lg:text-center">
            <SplitReveal as="span">{f.brand}</SplitReveal>
          </div>
        </div>
      </div>
    </footer>
  );
}
