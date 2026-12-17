"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { M } from "@/lib/messages";
import { Icon } from "./Icon";
import { Button } from "./Button";
import { useMenu } from "./MenuContext";
import { useLenis } from "./SmoothScroll";
import { NavLink } from "./NavLink";
import { SHOW_ABOUT_INVESTOR_PAGE, SHOW_BUSINESS_SECTION } from "@/lib/siteFlags";
import { GALLERY_CATEGORIES } from "@/lib/galleryManifest";

const LINKS = [
  { key: "home", href: "/" },
  { key: "business", href: "/#BusinessSpaces" },
  { key: "retailSpaces", href: "/#BusinessSpacesOptions" },
  { key: "gallery", href: "/gallery" },
  { key: "about", href: "/about" },
  { key: "team", href: "/our-team" },
  { key: "contact", href: "/contact" },
  { key: "aboutInvestor", href: "/about-the-investor" },
] as const;

export const VISIBLE_LINKS = LINKS.filter((link) => {
  if (!SHOW_BUSINESS_SECTION && (link.key === "business" || link.key === "retailSpaces")) return false;
  if (!SHOW_ABOUT_INVESTOR_PAGE && link.key === "aboutInvestor") return false;
  return true;
});

export function Header() {
  const h = M.Header;
  const { isMenuOpen, closeMenu, toggleMenu } = useMenu();
  const lenisRef = useLenis();
  const panelRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const lastScroll = useRef(0);
  const pathname = usePathname();

  // click outside closes the menu
  useEffect(() => {
    if (!isMenuOpen) return;
    const onDown = (e: Event) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) closeMenu();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [isMenuOpen, closeMenu]);

  // collapse the gallery categories sub-row whenever the mobile menu itself closes
  useEffect(() => {
    if (!isMenuOpen) setIsGalleryOpen(false);
  }, [isMenuOpen]);

  // the overlay menu only exists on phones; close it if the viewport grows past that
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 601px)");
    const onChange = () => { if (mq.matches) closeMenu(); };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [closeMenu]);

  // lock scroll on small screens while the menu is open
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1120px)");
    const apply = () => {
      const l = lenisRef.current;
      if (isMenuOpen && mq.matches) { l?.stop(); document.body.dataset.menuOpen = ""; }
      else { l?.start(); delete document.body.dataset.menuOpen; }
    };
    apply();
    mq.addEventListener("change", apply);
    return () => { mq.removeEventListener("change", apply); lenisRef.current?.start(); delete document.body.dataset.menuOpen; };
  }, [isMenuOpen, lenisRef]);

  // hide the pill when scrolling down (≤lg), show on scroll up / near the top
  useEffect(() => {
    if (isMenuOpen) { setHidden(false); return; }
    let stop = false;
    let lenis = lenisRef.current;
    const onScroll = () => {
      if (!lenis) return;
      const s = lenis.scroll;
      if (s < 80) setHidden(false);
      else if (s > lastScroll.current) setHidden(true);
      else if (s < lastScroll.current) setHidden(false);
      lastScroll.current = s;
    };
    const attach = () => {
      if (stop) return;
      lenis = lenisRef.current;
      if (!lenis) return void requestAnimationFrame(attach);
      lastScroll.current = lenis.scroll;
      lenis.on("scroll", onScroll);
    };
    attach();
    return () => { stop = true; lenis?.off("scroll", onScroll); };
  }, [isMenuOpen, lenisRef]);

  return (
    <div
      className={cn(
        "text-cream pointer-events-none fixed top-6 left-1/2 z-100 flex w-full max-w-240 -translate-x-1/2 justify-center rounded-[1.75rem] bg-[#1F261E]/80 backdrop-blur-lg transition-all ease-in-out max-lg:max-w-[calc(100%-3rem)] max-md:w-[calc(100%-3rem)] max-md:max-w-none",
        hidden && !isMenuOpen && "max-lg:-translate-y-[calc(100%+1.5rem)]",
      )}
    >
      <div ref={panelRef} className="pointer-events-auto relative w-full overflow-hidden rounded-[1.75rem] p-2 pb-2 transition-all md:overflow-visible">
        <div className="relative z-10 flex items-center justify-between max-md:flex-row-reverse max-md:px-4">
          <div className="relative z-10 md:hidden">
            <button
              type="button"
              onClick={toggleMenu}
              className="menu flex cursor-pointer items-center justify-center gap-3 pl-3 uppercase transition max-md:flex-row-reverse"
              aria-label="Open navigation menu"
              aria-expanded={isMenuOpen}
            >
              <div className={cn("flex w-10 flex-col justify-between transition-all duration-500", isMenuOpen ? "h-4" : "h-2")}>
                <span className={cn("bg-green block h-0.25 w-full origin-center transition-all duration-500", isMenuOpen ? "translate-y-[0.469rem] rotate-22" : "translate-y-0 rotate-0")} />
                <span className={cn("bg-green block h-0.25 w-full origin-center transition-all duration-500", isMenuOpen ? "-translate-y-[0.469rem] -rotate-22" : "translate-y-0 rotate-0")} />
              </div>
              <span className="max-md:hidden">{h.menu}</span>
            </button>
          </div>
          <NavLink href="/" className="relative z-10 shrink-0 md:pl-3" aria-label="Home">
            <Image
              src="/logo/logo-for-light-bg_png.png?v=20261217"
              alt="JTrace Construction"
              width={36}
              height={36}
              unoptimized
              className={cn("h-9 w-9 transition-all max-md:absolute max-md:top-1/2 max-md:left-0 max-md:-translate-y-1/2", isMenuOpen && "max-md:opacity-0")}
            />
            <Image
              src="/logo/logo-for-light-bg_png.png?v=20261217"
              alt="JTrace Construction"
              width={48}
              height={48}
              unoptimized
              className={cn("hidden opacity-0 transition-all max-md:block", isMenuOpen ? "h-12 w-12 max-md:opacity-100" : "h-9 w-9")}
            />
          </NavLink>
          <nav aria-label="Main" className="relative z-10 flex flex-1 items-center justify-center gap-1 px-4 max-md:hidden lg:gap-2">
            {VISIBLE_LINKS.map((l) => {
              const active = l.href === pathname;
              if (l.key === "gallery") {
                return (
                  <div key={l.key} className="group/gallery relative">
                    <NavLink
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      aria-haspopup="true"
                      className={cn(
                        "group menu relative flex items-center gap-1.5 overflow-hidden rounded-full px-3 py-2 whitespace-nowrap uppercase transition-colors duration-300 hover:bg-green/25 lg:px-4",
                        active ? "text-accent" : "text-cream",
                      )}
                    >
                      <span className="relative overflow-hidden">
                        <span className="block transition-transform duration-500 group-hover:-translate-y-[150%]">{h.links[l.key]}</span>
                        <span aria-hidden className="text-accent absolute inset-x-0 top-full block text-center transition-all duration-500 group-hover:top-1/2 group-hover:-translate-y-1/2">{h.links[l.key]}</span>
                      </span>
                      <Icon name="chevron_down" className="h-1.5 w-2.5 shrink-0 transition-transform duration-300 group-hover/gallery:-rotate-180" />
                      <span aria-hidden className={cn("bg-accent absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full transition-opacity", active ? "opacity-100" : "opacity-0")} />
                    </NavLink>
                    <div className="invisible absolute top-full left-1/2 z-20 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover/gallery:visible group-hover/gallery:opacity-100 group-focus-within/gallery:visible group-focus-within/gallery:opacity-100">
                      <div className="flex min-w-44 flex-col gap-0.5 rounded-2xl border border-cream/10 bg-[#1F261E] p-2 shadow-xl">
                        {GALLERY_CATEGORIES.map((c) => (
                          <NavLink
                            key={c}
                            href={`/gallery?category=${encodeURIComponent(c)}`}
                            className="rounded-full px-4 py-2 text-sm whitespace-nowrap text-cream uppercase transition-colors hover:bg-green/25 hover:text-accent"
                          >
                            {c}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }
              return (
                <NavLink
                  key={l.key}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group menu relative overflow-hidden rounded-full px-3 py-2 whitespace-nowrap uppercase transition-colors duration-300 hover:bg-green/25 lg:px-4",
                    active ? "text-accent" : "text-cream",
                  )}
                >
                  <span className="block transition-transform duration-500 group-hover:-translate-y-[150%]">{h.links[l.key]}</span>
                  <span aria-hidden className="text-accent absolute inset-x-0 top-full block text-center transition-all duration-500 group-hover:top-1/2 group-hover:-translate-y-1/2">{h.links[l.key]}</span>
                  <span aria-hidden className={cn("bg-accent absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full transition-opacity", active ? "opacity-100" : "opacity-0")} />
                </NavLink>
              );
            })}
          </nav>
          <div className="relative z-10 flex shrink-0 justify-end max-lg:hidden">
            <NavLink href="/contact">
              <Button variant="darkOutline" className="text-sand h-10 min-w-0" spanClassName="gap-4">
                {h.cta}
                <Icon name="arrow_right" className="text-green h-2.25 w-6" />
              </Button>
            </NavLink>
          </div>
        </div>

        {/* expanding menu: horizontal, stays inside the pill instead of going full-screen */}
        <div className={cn("grid grid-cols-1 overflow-hidden transition-all duration-500 ease-in-out md:hidden", isMenuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
          <div className="min-h-0 overflow-hidden">
            <div className="flex flex-col gap-3 px-1 pt-3 pb-1">
              <div className="relative">
                <nav
                  aria-label="Mobile"
                  className="flex items-center gap-1 overflow-x-auto px-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {VISIBLE_LINKS.map((l, i) => {
                    const active = l.href === pathname;
                    if (l.key === "gallery") {
                      return (
                        <div key={l.key} className="flex shrink-0 items-stretch">
                          <NavLink
                            href={l.href}
                            aria-current={active ? "page" : undefined}
                            style={{ transitionDelay: isMenuOpen ? `${(i + 1) * 60}ms` : "0ms" }}
                            className={cn(
                              "group relative shrink-0 overflow-hidden rounded-full py-2 pl-3.5 text-sm whitespace-nowrap uppercase transition-all duration-300 hover:bg-green/25",
                              active ? "text-accent" : "text-cream",
                              isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
                            )}
                          >
                            {h.links[l.key]}
                            <span aria-hidden className={cn("bg-accent absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full transition-opacity", active ? "opacity-100" : "opacity-0")} />
                          </NavLink>
                          <button
                            type="button"
                            onClick={() => setIsGalleryOpen((v) => !v)}
                            aria-expanded={isGalleryOpen}
                            aria-label="Toggle gallery categories"
                            style={{ transitionDelay: isMenuOpen ? `${(i + 1) * 60}ms` : "0ms" }}
                            className={cn(
                              "flex shrink-0 items-center rounded-full py-2 pr-3 pl-1.5 transition-all duration-300 hover:bg-green/25",
                              isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
                            )}
                          >
                            <Icon name="chevron_down" className={cn("text-cream-dark h-2 w-2.5 transition-transform duration-300", isGalleryOpen && "rotate-180")} />
                          </button>
                        </div>
                      );
                    }
                    return (
                      <NavLink
                        key={l.key}
                        href={l.href}
                        aria-current={active ? "page" : undefined}
                        style={{ transitionDelay: isMenuOpen ? `${(i + 1) * 60}ms` : "0ms" }}
                        className={cn(
                          "group relative shrink-0 overflow-hidden rounded-full px-3.5 py-2 text-sm whitespace-nowrap uppercase transition-all duration-300 hover:bg-green/25",
                          active ? "text-accent" : "text-cream",
                          isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
                        )}
                      >
                        {h.links[l.key]}
                        <span aria-hidden className={cn("bg-accent absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full transition-opacity", active ? "opacity-100" : "opacity-0")} />
                      </NavLink>
                    );
                  })}
                </nav>
                <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-[#1F261E] to-transparent" />
                <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-4 bg-gradient-to-l from-[#1F261E] to-transparent" />
              </div>
              <div className={cn("grid grid-cols-1 overflow-hidden transition-all duration-300 ease-in-out", isGalleryOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                <div className="min-h-0 overflow-hidden">
                  <nav
                    aria-label="Gallery categories"
                    className="flex items-center gap-1 overflow-x-auto px-1 pt-0.5 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  >
                    {GALLERY_CATEGORIES.map((c) => (
                      <NavLink
                        key={c}
                        href={`/gallery?category=${encodeURIComponent(c)}`}
                        className="text-cream-dark border-cream/15 shrink-0 rounded-full border px-3 py-1.5 text-xs whitespace-nowrap uppercase transition-colors hover:bg-green/25 hover:text-accent"
                      >
                        {c}
                      </NavLink>
                    ))}
                  </nav>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 px-2">
                <div className="flex gap-3 text-xs uppercase">
                  <span className="text-cream-dark">ENG</span>
                  <span className="text-green">SRB</span>
                </div>
                <NavLink href="/contact" className="button shrink-0">
                  <Button variant="darkOutline" className="h-10 min-w-0 px-4 text-xs" spanClassName="gap-2">
                    {h.cta}
                    <Icon name="arrow_right" className="text-green h-2 w-5" />
                  </Button>
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
