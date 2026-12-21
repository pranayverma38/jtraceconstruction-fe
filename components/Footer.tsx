"use client";
import { M } from "@/lib/messages";
import { SITE } from "@/lib/site";
import { CONTACT_DETAILS } from "./ContactDetails";
import { NavLink } from "./NavLink";
import { VISIBLE_LINKS } from "./Header";


// "9514 Alta Mira Dr, Dallas, TX 75218" -> street / city line
const [STREET, ...CITY] = CONTACT_DETAILS.address.split(", ");
const ADDRESS_LINES = [STREET, CITY.join(", ")];

const heading = "font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#a68150] mb-1 bsm:text-[12px] bmd:text-[13px]";
const body = "font-sans text-[14px] leading-[1.45] font-normal tracking-[0.04em] bsm:text-[15px] bmd:text-[16px]";
const linkBase = `${body} block py-1 text-[#fff4d6] short:py-0`;
const link = `${linkBase} uppercase`;

/** Footer layout and styling cloned from brethrendesignco.com, content from this site. */
export function Footer() {
  const links = M.Header.links;
  return (
    <footer id="footer" className="brethren-scope relative flex w-full flex-col overflow-x-clip bg-radial-[at_bottom_right] from-[#3E562E] to-[#2E3A26] px-4 pt-6 pb-6 text-[#fff4d6] bmd:px-8 bmd:pt-8 bmd:pb-8 blg:px-10 short:pt-4 short:pb-4 bmd:short:pt-5 bmd:short:pb-5 blg:pt-[88px] blg:short:pt-[80px]">
      {/* columns */}
      <div className="flex shrink-0 flex-row flex-wrap justify-between gap-x-4 gap-y-5 bmd:mt-6 short:mt-2 short:gap-y-3">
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
      <div className="flex shrink-0 flex-col justify-between gap-1 border-t border-[#a68150]/25 pt-4 bmd:flex-row bmd:gap-10 bmd:pt-6 short:pt-2">
        <div className={body}>© {SITE.year} {SITE.name}. All rights reserved.</div>
      </div>
    </footer>
  );
}
