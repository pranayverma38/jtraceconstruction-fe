"use client";
import { useState } from "react";
import { useScope } from "@/lib/useScope";
import { M } from "@/lib/messages";
import { SplitReveal } from "./SplitReveal";
import { useLenis } from "./SmoothScroll";

const labelCls = "small mb-2 block text-golden uppercase";
const inputCls = "paragraph border-pine-green text-pine-green placeholder:text-pine-green focus:border-green w-full border-0 border-b bg-transparent pb-1 outline-none transition-colors";
const SOCIALS = [
  { href: "https://www.instagram.com/belgradearbor/", label: "Instagram" },
  { href: "https://www.linkedin.com/company/belgrade-arbor", label: "Linkedin" },
  { href: "https://www.facebook.com/belgradearbor/", label: "Facebook" },
];
const NAV = [
  { key: "home", href: "#" },
  { key: "3d", href: "#" },
  { key: "residences", href: "#ResidenceOptions" },
  { key: "business", href: "#BusinessSpaces" },
  { key: "retailSpaces", href: "#BusinessSpacesOptions" },
  { key: "location", href: "#Around" },
  { key: "amenities", href: "#Amenities" },
  { key: "contact", href: "#footer" },
  { key: "about", href: "#" },
] as const;

export function Footer() {
  const f = M.Footer;
  const links = M.Header.links;
  const lenisRef = useLenis();
  const [consent, setConsent] = useState(false);

  const ref = useScope<HTMLElement>((g) => {
    g.from(".fadeElement", { opacity: 0, y: "2rem", x: "-2rem", duration: 1, stagger: 0.1, scrollTrigger: { trigger: ".wrapper" } });
    g.to(".front", { y: "10rem", scrollTrigger: { trigger: ".scroller", start: "top bottom", end: "bottom bottom", scrub: true } });
  });

  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const target = href === "#" ? 0 : (document.querySelector(href) as HTMLElement | null);
    if (target !== null) lenisRef.current?.scrollTo(target as number | HTMLElement, { duration: 2 });
  };

  return (
    <footer ref={ref} id="footer" className="to-vanilla relative bg-linear-to-t from-[#8AB6D2]">
      <div className="scroller pointer-events-none absolute h-full w-full" />
      <div className="wrapper pt-25">
        <div className="content flex gap-5 max-2xl:gap-15 max-lg:flex-wrap max-lg:justify-start max-lg:gap-5 max-lg:gap-y-22 max-md:gap-y-12!">
          <div className="w-1/3 max-2xl:w-1/2 max-lg:w-2/3 max-md:w-full">
            <SplitReveal as="p" className="heading-2 leading-tight font-light uppercase">{f.heading}</SplitReveal>
            <SplitReveal as="p" className="paragraph mt-6">{f.subscribeText}</SplitReveal>
            <form onSubmit={(e) => e.preventDefault()} className="mt-10 flex w-3/4 flex-col items-start gap-6 max-md:mt-15 max-md:w-full">
              <div className="flex w-full gap-4 max-md:flex-wrap max-md:gap-6">
                <div className="fadeElement w-1/2 max-md:w-full">
                  <label htmlFor="footer-first-name" className={labelCls}>{f.firstName}</label>
                  <input id="footer-first-name" type="text" name="firstName" className={inputCls} required />
                </div>
                <div className="fadeElement w-1/2 max-md:w-full">
                  <label htmlFor="footer-last-name" className={labelCls}>{f.lastName}</label>
                  <input id="footer-last-name" type="text" name="lastName" className={inputCls} required />
                </div>
              </div>
              <div className="fadeElement w-full">
                <label htmlFor="footer-email" className={labelCls}>{f.email}</label>
                <input id="footer-email" type="email" name="email" className={inputCls} required />
              </div>
              <label className="fadeElement my-4 flex cursor-pointer items-start gap-3">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={consent}
                  onClick={() => setConsent((c) => !c)}
                  className={`border-green mt-1 flex h-4 w-4 shrink-0 items-center justify-center border text-vanilla ${consent ? "bg-pine-green border-pine-green" : "bg-transparent"}`}
                >
                  {consent && (
                    <svg width="11" height="8" viewBox="0 0 11 8" fill="none"><path d="M0.640625 3.52606L3.92343 6.80896L10.0906 0.641846" stroke="currentColor" strokeWidth="1.28358" strokeLinecap="round" /></svg>
                  )}
                </button>
                <span className="small text-golden">{f.consent}</span>
              </label>
              <button className="link fadeElement max-md:mx-auto" type="submit">{f.submit}</button>
            </form>
          </div>
          <div className="w-1/12 max-2xl:hidden" />
          <div className="w-1/6 max-lg:w-1/3 max-md:flex max-md:w-full max-md:flex-col max-md:items-center">
            <ul className="space-y-3">
              {NAV.map((l) => (
                <li key={l.key} className="fadeElement max-md:text-center">
                  <a href={l.href} onClick={(e) => go(e, l.href)} className="hover:text-green paragraph font-normal uppercase transition">{links[l.key]}</a>
                </li>
              ))}
            </ul>
            <a href="#" onClick={(e) => e.preventDefault()} className="paragraph fadeElement hover:text-green transition mt-10 inline-block font-normal max-md:mt-4">{f.privacyPolicy}</a>
          </div>
          <div className="w-1/12 max-lg:w-1/6 max-md:w-full">
            <ul className="space-y-3 max-md:flex max-md:flex-col max-md:items-center">
              {SOCIALS.map((s) => (
                <li key={s.label} className="fadeElement">
                  <a target="_blank" rel="noopener noreferrer" className="hover:text-green text-golden paragraph font-normal transition" href={s.href}>{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="w-1/12 max-2xl:hidden" />
          <div className="w-1/4 max-lg:w-5/12 max-md:w-full">
            <SplitReveal as="p" type="paragraph" className="small">{f.disclaimer}</SplitReveal>
            <div className="mt-6 flex flex-col max-sm:w-2/3">
              <SplitReveal as="span">{f.contact}</SplitReveal>
              <SplitReveal>
                <a href="tel:+38169684444" className="text-golden detail">+381 69 68 44 44</a>
              </SplitReveal>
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
