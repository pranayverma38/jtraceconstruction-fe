"use client";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { M } from "@/lib/messages";
import { Icon } from "./Icon";
import { Button } from "./Button";
import { useMenu } from "./MenuContext";
import { useLenis } from "./SmoothScroll";

const LINKS = [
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

export function Header() {
  const h = M.Header;
  const { isMenuOpen, closeMenu, toggleMenu } = useMenu();
  const lenisRef = useLenis();
  const panelRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);
  const lastScroll = useRef(0);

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

  const goTo = (e: React.MouseEvent, href: string) => {
    if (href.startsWith("#") && href.length > 1) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) lenisRef.current?.scrollTo(el as HTMLElement, { duration: 2 });
      closeMenu();
    } else if (href === "#") {
      e.preventDefault();
      if (href === "#") lenisRef.current?.scrollTo(0, { duration: 2 });
      closeMenu();
    }
  };

  return (
    <div
      className={cn(
        "text-cream pointer-events-none fixed top-6 left-1/2 z-100 flex w-full max-w-160 -translate-x-1/2 justify-center rounded-[1.75rem] bg-[#1F261E]/80 backdrop-blur-lg transition-all ease-in-out max-lg:max-w-113 max-md:h-12.5 max-md:w-[calc(100%-3rem)] max-md:max-w-none max-md:overflow-y-hidden",
        hidden && !isMenuOpen && "max-lg:-translate-y-[calc(100%+1.5rem)]",
        isMenuOpen && "max-md:top-0! max-md:h-full max-md:w-full max-md:overflow-y-auto! max-md:rounded-none!",
      )}
    >
      <div
        ref={panelRef}
        className={cn(
          "pointer-events-auto relative w-full overflow-hidden rounded-[1.75rem] p-2 transition-all",
          isMenuOpen ? "pb-6 max-md:pt-8" : "pb-2",
        )}
      >
        <div className="relative z-10 flex items-center justify-between max-md:flex-row-reverse max-md:px-4">
          <div className="relative z-10 flex-1 max-md:flex-0">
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
          <a href="#" onClick={(e) => goTo(e, "#")} className="relative z-10">
            <Icon name="logo_symbol" className={cn("text-golden h-9 w-9 transition-all max-md:absolute max-md:top-1/2 max-md:left-0 max-md:-translate-y-1/2", isMenuOpen && "max-md:opacity-0")} />
            <Icon name="logotype" className={cn("text-golden hidden opacity-0 transition-all max-md:block", isMenuOpen ? "h-12 w-25 max-md:opacity-100" : "h-9 w-9")} />
          </a>
          <div className="relative z-10 flex flex-1 justify-end max-md:hidden">
            <a href="#footer" onClick={(e) => goTo(e, "#footer")}>
              <Button variant="darkOutline" className="text-sand h-10 min-w-0" spanClassName="gap-4">
                {h.cta}
                <Icon name="arrow_right" className="text-green h-2.25 w-6" />
              </Button>
            </a>
          </div>
        </div>

        {/* expanding menu */}
        <div className={cn("grid grid-cols-1 transition-all max-md:h-9/10 max-md:flex-1", isMenuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr] max-md:grid-rows-[1fr]")}>
          <div className="flex h-full flex-col items-center justify-start overflow-hidden transition-all duration-500 max-md:justify-between max-md:gap-5">
            <a href="#" onClick={(e) => goTo(e, "#")} className="flex-1 max-md:hidden">
              <Icon name="logotype" className={cn("text-golden mx-auto mt-12 h-20 w-40 max-w-none shrink-0 transition-all max-xl:h-14", isMenuOpen ? "opacity-100 delay-500" : "opacity-0")} />
            </a>
            <nav className="mt-12 flex flex-col max-md:mt-10">
              {LINKS.map((l, i) => (
                <a
                  key={l.key}
                  href={l.href}
                  onClick={(e) => goTo(e, l.href)}
                  style={{ transitionDelay: isMenuOpen ? `${(i + 1) * 70}ms` : "0ms" }}
                  className={cn("group heading-3 relative w-full overflow-hidden text-center transition max-md:text-[2rem]", isMenuOpen ? "opacity-100" : "opacity-0")}
                >
                  <span className="text-cream-dark block translate-y-0 py-1 leading-tight transition group-hover:-translate-y-full">{h.links[l.key]}</span>
                  <span className="text-accent absolute top-1/2 left-0 block w-full translate-y-full py-1 text-center italic transition group-hover:-translate-y-1/2">{h.links[l.key]}</span>
                </a>
              ))}
            </nav>
            <div className="mt-8 flex gap-4 uppercase">
              <span className="text-cream-dark">ENG</span>
              <span className="text-green">SRB</span>
            </div>
            <a href="#footer" onClick={(e) => goTo(e, "#footer")} className="button mt-15 hidden w-full max-md:mt-0 max-md:inline-block max-md:px-4">
              <Button variant="darkOutline" className="w-full">
                {h.cta}
                <Icon name="arrow_right" className="text-green h-2.25 w-6" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
