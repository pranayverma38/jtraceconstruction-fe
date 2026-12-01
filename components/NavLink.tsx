"use client";
import type { AnchorHTMLAttributes } from "react";
import { useSiteNav } from "./SiteShell";

/** Anchor that routes through the site shell (curtain transition / smooth in-page scroll) for internal hrefs. */
export function NavLink({ href, onClick, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const { navigate } = useSiteNav();
  const internal = href.startsWith("/") || href.startsWith("#");
  return (
    <a
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (!internal || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        navigate(href);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
