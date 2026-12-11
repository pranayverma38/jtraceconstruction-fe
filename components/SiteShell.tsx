"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { SmoothScroll, useLenis } from "./SmoothScroll";
import { MenuProvider, useMenu } from "./MenuContext";
import { Header } from "./Header";
import { CursorTrail } from "./CursorTrail";

const EASE = "power2.inOut";
type Nav = { navigate: (href: string) => void };
const NavContext = createContext<Nav>({ navigate: () => {} });
export const useSiteNav = () => useContext(NavContext);

function Shell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const lenisRef = useLenis();
  const { closeMenu } = useMenu();
  const [hideGalleryCta, setHideGalleryCta] = useState(false);
  const curtain = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const pendingHash = useRef<string | null>(null);

  const scrollToHash = useCallback(
    (hash: string, immediate = false) => {
      const lenis = lenisRef.current;
      if (!hash || hash === "#") return void lenis?.scrollTo(0, { immediate, force: immediate, duration: 2 });
      const el = document.querySelector(hash);
      if (el) lenis?.scrollTo(el as HTMLElement, { immediate, force: immediate, duration: 2 });
    },
    [lenisRef],
  );

  /** Same-page anchors scroll smoothly; other routes play the original's green curtain transition. */
  const navigate = useCallback(
    (href: string) => {
      closeMenu();
      const url = new URL(href, window.location.href);
      if (url.pathname === pathname) {
        if (url.search !== window.location.search) router.replace(url.pathname + url.search + url.hash, { scroll: false });
        scrollToHash(url.hash || "#");
        return;
      }
      if (busy.current) return;
      busy.current = true;
      pendingHash.current = url.hash || null;
      const c = curtain.current;
      const p = page.current;
      if (!c || !p) return void router.push(url.pathname + url.search + url.hash);
      gsap.set(c, { scaleY: 0, transformOrigin: "bottom" });
      gsap
        .timeline({
          onComplete: () => {
            // let WebGL scenes (drei <Html>) tear down in their own commit before the route swaps
            window.dispatchEvent(new Event("site:leave"));
            setTimeout(() => router.push(url.pathname + url.search + url.hash), 80);
          },
        })
        .to(c, { scaleY: 1, duration: 1, ease: EASE }, 0)
        .to(p, { y: "-50vh", duration: 1, ease: EASE }, 0);
    },
    [closeMenu, pathname, router, scrollToHash],
  );

  // enter animation once the new route has mounted
  useEffect(() => {
    if (!busy.current) return;
    const c = curtain.current;
    const p = page.current;
    if (!c || !p) return void (busy.current = false);
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    gsap.set(c, { scaleY: 1, transformOrigin: "bottom" });
    gsap.set(p, { y: "50vh" });
    gsap
      .timeline({
        onComplete: () => {
          gsap.set(p, { clearProps: "transform" });
          gsap.set(c, { scaleY: 0 });
          busy.current = false;
          ScrollTrigger.refresh();
          if (pendingHash.current && pathname !== "/") scrollToHash(pendingHash.current, true);
          pendingHash.current = null;
        },
      })
      .to(c, { scaleY: 0, transformOrigin: "top", duration: 1, ease: EASE }, 0)
      .to(p, { y: 0, duration: 1, ease: EASE }, 0);
  }, [pathname, lenisRef, scrollToHash]);

  useEffect(() => {
    if (pathname !== "/") return void setHideGalleryCta(false);
    const target = document.querySelector<HTMLElement>("[data-hide-gallery-cta]");
    if (!target) return void setHideGalleryCta(false);

    const observer = new IntersectionObserver(
      ([entry]) => setHideGalleryCta(entry.isIntersecting),
      { threshold: 0.01 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <NavContext.Provider value={{ navigate }}>
      <Header />
      <CursorTrail />
      {pathname !== "/gallery" ? (
        <a
          href="/gallery"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
            e.preventDefault();
            navigate("/gallery");
          }}
          className={`bg-sand text-pine-green fixed top-1/2 right-0 z-90 hidden translate-x-[35%] -translate-y-1/2 rotate-90 px-6 py-4 text-xs font-medium uppercase tracking-[0.24em] transition-opacity duration-300 md:block ${hideGalleryCta ? "pointer-events-none opacity-0" : "opacity-100 hover:opacity-80"}`}
        >
          View Gallery
        </a>
      ) : null}
      <div ref={page} className="w-full">
        <main className="min-h-screen w-full">{children}</main>
      </div>
      <div ref={curtain} className="bg-pine-green pointer-events-none fixed inset-0 z-100" style={{ transformOrigin: "bottom", transform: "scaleY(0)" }} aria-hidden />
    </NavContext.Provider>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <MenuProvider>
        <Shell>{children}</Shell>
      </MenuProvider>
    </SmoothScroll>
  );
}
