"use client";
import { M } from "@/lib/messages";
import { SITE } from "@/lib/site";
import { CONTACT_DETAILS } from "./ContactDetails";
import { LETS_DO_WORK_PATHS, LETS_DO_WORK_VIEWBOX } from "@/lib/letsDoWork";
import { NavLink } from "./NavLink";
import { VISIBLE_LINKS } from "./Header";


// "9514 Alta Mira Dr, Dallas, TX 75218" -> street / city line
const [STREET, ...CITY] = CONTACT_DETAILS.address.split(", ");
const ADDRESS_LINES = [STREET, CITY.join(", ")];

const heading = "font-bre-heading text-[23px] leading-6 font-normal uppercase bsm:text-[26px] bmd:text-[29px] short:leading-5";
const body = "font-bre-mono text-[14px] leading-[185.714%] font-normal bsm:text-[16px] bsm:leading-[187.5%] bmd:text-[18px] bmd:leading-[177.778%] short:leading-[140%] short:bmd:text-[16px] tiny:leading-[120%]";
const linkBase = `${body} block py-1 text-[#fff4d6] short:py-0`;
const link = `${linkBase} uppercase`;

/** Full-viewport footer (layout and styling cloned from brethrendesignco.com, content from this site). */
export function Footer() {
  const links = M.Header.links;
  return (
    <footer id="footer" className="brethren-scope relative flex min-h-screen min-h-[100svh] w-full flex-col overflow-x-clip bg-radial-[at_bottom_right] from-[#3E562E] to-[#2E3A26] px-4 pt-6 pb-6 text-[#fff4d6] bmd:px-8 bmd:pt-8 bmd:pb-8 blg:px-10 short:pt-4 short:pb-4 bmd:short:pt-5 bmd:short:pb-5 blg:pt-[88px] blg:short:pt-[80px]">
      {/* "Let's Do Work!" call to action */}
      <NavLink href="/contact" aria-label="Let's do work — get in touch" className="group flex min-h-0 w-full flex-1 cursor-pointer flex-col">
        {/* headline scales to the space left on screen (never the photo) */}
        <div className="relative min-h-[calc((100vw-32px)*0.1058)] w-full flex-1 bmd:min-h-[40px]">
          <svg viewBox={LETS_DO_WORK_VIEWBOX} preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Let's do work!" dangerouslySetInnerHTML={{ __html: LETS_DO_WORK_PATHS }} />
        </div>
        <div className="relative mt-3 flex w-full shrink-0 justify-center bmd:mt-4">
          <img src="/brethren/bros-landscape.webp" alt="" width={2000} height={1092} className="relative z-[1] h-auto w-full max-w-[325px] px-5 bmd:max-w-[825px]" />
          <div className="absolute bottom-0 left-0 h-[90%] w-full overflow-hidden rounded-[16px] bg-[#f7819e] bsm:rounded-[24px]">
            <img src="/brethren/pattern.webp" alt="" className="h-full w-full object-cover opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-20" />
          </div>
        </div>
      </NavLink>

      {/* columns */}
      <div className="mt-5 flex shrink-0 flex-row flex-wrap justify-between gap-x-4 gap-y-5 bmd:mt-6 short:mt-2 short:gap-y-3">
        <div className="flex w-full flex-col gap-y-2 bmd:w-1/3">
          <div className={heading}>Explore</div>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-0 bmd:grid-cols-1 blg:grid-cols-2">
            {VISIBLE_LINKS.map((l) => (
              <li key={l.key}>
                <NavLink href={l.href} aria-label={links[l.key]} className={link}>{links[l.key]}</NavLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex w-[calc(50%-8px)] flex-col gap-y-2 bmd:w-1/3">
          <div className={heading}>Follow</div>
          <ul className="block">
            <li>
              <a href={CONTACT_DETAILS.instagramUrl} target="_blank" rel="noopener noreferrer" className={linkBase}>{CONTACT_DETAILS.instagramHandle}</a>
            </li>
          </ul>
        </div>
        <div className="flex w-[calc(50%-8px)] flex-col gap-y-2 bmd:w-auto bmd:max-w-1/3">
          <div className={heading}>Contact</div>
          <ul className="block">
            <li>
              <a href={`mailto:${CONTACT_DETAILS.email}`} className={`${link} break-all`}>{CONTACT_DETAILS.email}</a>
            </li>
            <li>
              <a href={CONTACT_DETAILS.addressUrl} target="_blank" rel="noopener noreferrer" className={`${link} break-words`}>
                {ADDRESS_LINES.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* legal row */}
      <div className="flex shrink-0 flex-col justify-between gap-1 pt-4 bmd:flex-row bmd:gap-10 bmd:pt-6 short:pt-2">
        <div className={body}>All Rights Reserved {SITE.name} {SITE.year}</div>
        <div className={body}>Site by {SITE.credit}</div>
      </div>
    </footer>
  );
}
