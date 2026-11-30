"use client";
import { useEffect, useRef, type VideoHTMLAttributes } from "react";

/** Original `i` component: <video> that only loads/plays once near the viewport. */
export function LazyVideo({ src, rootMargin = "400px", ...rest }: { src: string; rootMargin?: string } & VideoHTMLAttributes<HTMLVideoElement>) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        v.muted = true;
        if (!v.getAttribute("src")) {
          v.src = src;
          v.load();
        }
        v.play().catch(() => {});
      },
      { rootMargin },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src, rootMargin]);
  return <video ref={ref} muted loop playsInline preload="none" {...rest} />;
}
