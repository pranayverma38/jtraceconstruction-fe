"use client";
import { useScope } from "@/lib/useScope";
import { M } from "@/lib/messages";
import { SplitReveal } from "./SplitReveal";
import { NavLink } from "./NavLink";
import { ContactDetails } from "./ContactDetails";
const NAV = [
  { key: "home", href: "/" },
  { key: "3d", href: "#" },
  { key: "residences", href: "/#ResidenceOptions" },
  { key: "business", href: "/#BusinessSpaces" },
  { key: "retailSpaces", href: "/#BusinessSpacesOptions" },
  { key: "location", href: "/#Around" },
  { key: "amenities", href: "/#Amenities" },
  { key: "contact", href: "/contact" },
  { key: "about", href: "/about-the-investor" },
] as const;

export function Footer() {
  const f = M.Footer;
  const links = M.Header.links;

  const ref = useScope<HTMLElement>((g) => {
    g.from(".fadeElement", { opacity: 0, y: "2rem", x: "-2rem", duration: 1, stagger: 0.1, scrollTrigger: { trigger: ".wrapper" } });
    g.to(".front", { y: "10rem", scrollTrigger: { trigger: ".scroller", start: "top bottom", end: "bottom bottom", scrub: true } });
  });

  return (
    <footer ref={ref} id="footer" className="to-vanilla relative bg-linear-to-t from-[#8AB6D2]">
      <div className="scroller pointer-events-none absolute h-full w-full" />
      <div className="wrapper pt-25">
        <div className="content flex gap-5 max-2xl:gap-15 max-lg:flex-wrap max-lg:justify-start max-lg:gap-5 max-lg:gap-y-22 max-md:gap-y-12!">
          <div className="w-1/6 max-lg:w-1/3 max-md:flex max-md:w-full max-md:flex-col max-md:items-center">
            <ul className="space-y-3">
              {NAV.map((l) => (
                <li key={l.key} className="fadeElement max-md:text-center">
                  <NavLink href={l.href} className="hover:text-green paragraph font-normal uppercase transition">{links[l.key]}</NavLink>
                </li>
              ))}
            </ul>
            <NavLink href="#" className="paragraph fadeElement hover:text-green mt-10 inline-block font-normal max-md:mt-4">{f.privacyPolicy}</NavLink>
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
      <div className="pointer-events-none -mt-200 w-full overflow-clip select-none max-2xl:-mt-150 max-lg:-mt-120 max-lg:flex max-lg:items-center max-lg:justify-end max-md:-mt-70">
        <img src="/home/footer/front.webp" alt="footer" width={1920} height={1411} className="front h-auto w-full max-w-none max-lg:min-w-400 max-lg:translate-x-25 max-lg:object-cover max-lg:object-right max-md:min-w-210" loading="eager" />
        <div className="absolute bottom-0 left-0 h-auto w-full">
          <img src="/home/footer/tree-l.webp" alt="footer" width={387} height={559} className="absolute bottom-0 left-0 h-auto w-96 max-w-none max-2xl:w-75 max-lg:hidden" />
          <img src="/home/footer/tree-r.webp" alt="footer" width={1354} height={641} className="absolute right-0 bottom-0 h-auto w-335 max-w-none max-2xl:w-250 max-lg:w-[150%] max-md:w-150" />
        </div>
      </div>
      <div className="absolute bottom-15 left-0 z-10 w-full max-md:bottom-10">
        <div className="wrapper flex items-end justify-between max-lg:flex-col-reverse max-lg:items-center max-lg:gap-5">
          <div className="small text-cream w-1/6 max-lg:w-full max-lg:text-center max-md:text-[0.625rem]">©{new Date().getFullYear()}. {f.copyright}</div>
          <div className="heading-1 text-cream w-7/12 text-right font-light uppercase max-xl:w-2/3 max-lg:w-full max-lg:text-center">
            <SplitReveal as="span">{f.brand}</SplitReveal>
          </div>
        </div>
      </div>
    </footer>
  );
}
