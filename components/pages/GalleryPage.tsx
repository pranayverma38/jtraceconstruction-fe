"use client";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/Icon";
import { Footer } from "@/components/Footer";
import { GALLERY_CATEGORIES, GALLERY_IMAGES, type GalleryCategory } from "@/lib/galleryManifest";

type Category = GalleryCategory;

const CATEGORIES = GALLERY_CATEGORIES;
const IMAGES_BY_CATEGORY = GALLERY_IMAGES;

/** Cycled per tile so the masonry columns have an organic, varied rhythm. */
const HEIGHTS = ["h-56", "h-72", "h-64", "h-84", "h-48", "h-76"];

const INITIAL_BATCH = 8;
const BATCH_SIZE = 8;

type Tile = { key: string; src: string };

/** Builds the tile list for a category from the published R2 objects. */
function buildPool(category: Category): Tile[] {
  const sources = IMAGES_BY_CATEGORY[category];
  return sources.map((src, i) => ({ key: `${category}-${i}`, src }));
}

const POOLS: Record<Category, Tile[]> = Object.fromEntries(CATEGORIES.map((c) => [c, buildPool(c)])) as Record<Category, Tile[]>;

/** Matches the sm/lg breakpoints used below - kept in sync so the column count is known on the client. */
function getColumnCount() {
  if (typeof window === "undefined") return 4;
  if (window.matchMedia("(min-width: 1024px)").matches) return 4;
  if (window.matchMedia("(min-width: 640px)").matches) return 3;
  return 2;
}

type LightboxImage = { src: string; alt: string; index: number; total: number };

function getImageAlt(category: Category) {
  return category === "Details" ? "Architectural detail photo" : `${category} photo`;
}

/** Fullscreen preview with a gradual open/close animation and inline gallery navigation. */
function Lightbox({
  image,
  onClose,
  onPrev,
  onNext,
}: {
  image: LightboxImage | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);
  const hasPrev = !!image && image.index > 0;
  const hasNext = !!image && image.index < image.total - 1;

  useEffect(() => {
    if (!image) return;
    closingRef.current = false;
    const overlay = overlayRef.current;
    const dialog = dialogRef.current;
    if (!overlay || !dialog) return;
    gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out" });
    gsap.fromTo(dialog, { opacity: 0, scale: 0.85, y: 24 }, { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "power3.out" });

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft" && hasPrev) {
        e.preventDefault();
        onPrev();
      }
      if (e.key === "ArrowRight" && hasNext) {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [image, hasNext, hasPrev, onNext, onPrev]);

  const close = () => {
    if (closingRef.current || !image) return;
    closingRef.current = true;
    const overlay = overlayRef.current;
    const dialog = dialogRef.current;
    if (!overlay || !dialog) return void onClose();
    gsap.to(dialog, { opacity: 0, scale: 0.85, y: 24, duration: 0.3, ease: "power1.in" });
    gsap.to(overlay, { opacity: 0, duration: 0.3, ease: "power1.in", onComplete: onClose });
  };

  if (!image) return null;
  return (
    <div
      ref={overlayRef}
      onClick={close}
      className="fixed inset-0 z-200 flex items-center justify-center bg-black/85 p-6 backdrop-blur-sm max-md:p-4"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          close();
        }}
        aria-label="Close image"
        className="border-cream-dark/60 text-cream fixed top-6 right-6 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border bg-black/50 backdrop-blur-sm transition-colors hover:bg-black/80 max-md:top-4 max-md:right-4"
      >
        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
          <path d="M1 1L15 15M15 1L1 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      {image.total > 1 ? (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (hasPrev) onPrev();
            }}
            aria-label="Previous image"
            disabled={!hasPrev}
            className="border-cream-dark/60 text-cream fixed top-1/2 left-6 z-10 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border bg-black/50 backdrop-blur-sm transition-colors hover:bg-black/80 disabled:cursor-default disabled:opacity-35 disabled:hover:bg-black/50 max-md:left-4 max-md:h-11 max-md:w-11"
          >
            <Icon name="arrow_right" className="h-4 w-6 rotate-180" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (hasNext) onNext();
            }}
            aria-label="Next image"
            disabled={!hasNext}
            className="border-cream-dark/60 text-cream fixed top-1/2 right-6 z-10 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border bg-black/50 backdrop-blur-sm transition-colors hover:bg-black/80 disabled:cursor-default disabled:opacity-35 disabled:hover:bg-black/50 max-md:right-4 max-md:h-11 max-md:w-11"
          >
            <Icon name="arrow_right" className="h-4 w-6" />
          </button>
        </>
      ) : null}
      <div ref={dialogRef} onClick={(e) => e.stopPropagation()} className="relative max-h-full max-w-full">
        <div className="text-cream/85 absolute top-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/45 px-3 py-1 text-xs tracking-[0.18em] uppercase backdrop-blur-sm max-md:top-3">
          {image.index + 1} / {image.total}
        </div>
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          className="max-h-[85svh] max-w-[90vw] rounded-2xl object-contain shadow-2xl max-md:max-h-[80svh] max-md:max-w-[94vw]"
        />
      </div>
    </div>
  );
}

function GalleryTabs({ active, onChange }: { active: Category; onChange: (c: Category) => void }) {
  return (
    <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:flex-wrap md:justify-center md:gap-3 md:px-0">
      {CATEGORIES.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => onChange(c)}
          aria-pressed={active === c}
          className={cn(
            "menu shrink-0 cursor-pointer rounded-full border px-6 py-3 uppercase transition-all max-md:px-4 max-md:py-1.5 max-md:text-[0.6875rem]",
            active === c
              ? "border-golden bg-pine-green text-cream"
              : "border-cream-dark bg-transparent text-pine-green hover:border-golden hover:bg-sand",
          )}
        >
          {c}
        </button>
      ))}
    </div>
  );
}

/** Resolves the `?category=` query param (case-insensitive) to a known category, falling back to "Living". */
function resolveCategory(raw: string | null): Category {
  const match = CATEGORIES.find((c) => c.toLowerCase() === raw?.toLowerCase());
  return match ?? "Living";
}

function GallerySection() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [category, setCategory] = useState<Category>(() => resolveCategory(searchParams.get("category")));
  const [count, setCount] = useState(INITIAL_BATCH);
  const [columnCount, setColumnCount] = useState(4);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const enteredRef = useRef<Set<string>>(new Set());
  const switchingRef = useRef(false);

  const pool = POOLS[category];
  const visible = useMemo(() => pool.slice(0, count), [pool, count]);
  const lightbox = useMemo<LightboxImage | null>(() => {
    if (lightboxIndex === null) return null;
    const current = pool[lightboxIndex];
    if (!current) return null;
    return { src: current.src, alt: getImageAlt(category), index: lightboxIndex, total: pool.length };
  }, [category, lightboxIndex, pool]);

  // Track the responsive column count in JS (instead of CSS multi-column) so appending new
  // tiles only extends a column instead of re-balancing/reflowing every column's content.
  useEffect(() => {
    const update = () => setColumnCount(getColumnCount());
    update();
    const mqLg = window.matchMedia("(min-width: 1024px)");
    const mqSm = window.matchMedia("(min-width: 640px)");
    mqLg.addEventListener("change", update);
    mqSm.addEventListener("change", update);
    return () => {
      mqLg.removeEventListener("change", update);
      mqSm.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (lightboxIndex !== null && !pool[lightboxIndex]) {
      setLightboxIndex(null);
    }
  }, [lightboxIndex, pool]);

  // Deterministically bucket tiles into columns by index, so a tile's column never changes
  // once assigned - new tiles only ever append to the end of a column.
  const columns = useMemo(() => {
    const cols: { tile: Tile; index: number }[][] = Array.from({ length: columnCount }, () => []);
    visible.forEach((tile, i) => cols[i % columnCount].push({ tile, index: i }));
    return cols;
  }, [visible, columnCount]);

  // Fade/scale/slide in any tile that hasn't played its entrance yet - covers both the
  // initial batch of a category and every batch appended by the scroll pagination below.
  useEffect(() => {
    const els = containerRef.current?.querySelectorAll<HTMLElement>(".gallery-tile") ?? [];
    const fresh: HTMLElement[] = [];
    els.forEach((el) => {
      const key = el.dataset.key;
      if (key && !enteredRef.current.has(key)) {
        fresh.push(el);
        enteredRef.current.add(key);
      }
    });
    if (!fresh.length) return;
    gsap.fromTo(
      fresh,
      { opacity: 0, y: 36, scale: 0.94 },
      { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power2.out", stagger: 0.06 },
    );
  }, [category, count]);

  // Pagination on scroll: load the next batch once the sentinel nears the viewport.
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setCount((c) => (c >= pool.length ? c : Math.min(c + BATCH_SIZE, pool.length)));
        }
      },
      { rootMargin: "0px 0px 250px 0px" },
    );
    io.observe(sentinel);
    return () => io.disconnect();
  }, [category, pool.length]);

  const handleTabChange = (next: Category) => {
    if (next === category || switchingRef.current) return;
    const tiles = containerRef.current?.querySelectorAll<HTMLElement>(".gallery-tile");
    const finishSwitch = () => {
      enteredRef.current.clear();
      setCategory(next);
      setCount(INITIAL_BATCH);
      switchingRef.current = false;
      // Keep the URL shareable/bookmarkable without triggering a route transition.
      router.replace(`${pathname}?category=${encodeURIComponent(next)}`, { scroll: false });
    };
    if (!tiles || !tiles.length) return void finishSwitch();

    switchingRef.current = true;
    // Gradually hide the current photos before the new category's photos mount and fade in.
    gsap.to(tiles, {
      opacity: 0,
      y: -24,
      scale: 0.94,
      duration: 0.35,
      stagger: 0.015,
      ease: "power1.in",
      onComplete: finishSwitch,
    });
  };

  const openLightbox = (index: number) => {
    setCount((current) => Math.max(current, index + 1));
    setLightboxIndex(index);
  };

  const goToLightboxIndex = (index: number) => {
    if (index < 0 || index >= pool.length) return;
    setCount((current) => Math.max(current, index + 1));
    setLightboxIndex(index);
  };

  return (
    <>
      <GalleryTabs active={category} onChange={handleTabChange} />
      <div ref={containerRef} className="mt-10 flex gap-4 max-md:mt-8">
        {columns.map((col, ci) => (
          <div key={ci} className="flex flex-1 flex-col gap-4">
            {col.map(({ tile, index }) => (
              <div
                key={tile.key}
                data-key={tile.key}
                role="button"
                tabIndex={0}
                aria-label={`Open ${category} photo`}
                onClick={() => openLightbox(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openLightbox(index);
                  }
                }}
                className={cn(
                  "gallery-tile group w-full cursor-pointer overflow-hidden rounded-2xl will-change-transform",
                  HEIGHTS[index % HEIGHTS.length],
                )}
              >
                <img
                  src={tile.src}
                  alt={getImageAlt(category)}
                  loading={index < 4 ? "eager" : "lazy"}
                  decoding="async"
                  className="h-full w-full object-cover select-none transition-transform duration-500 ease-out group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
      <div ref={sentinelRef} aria-hidden className="h-1 w-full" />
      <Lightbox
        image={lightbox}
        onClose={() => setLightboxIndex(null)}
        onPrev={() => {
          if (lightboxIndex !== null) goToLightboxIndex(lightboxIndex - 1);
        }}
        onNext={() => {
          if (lightboxIndex !== null) goToLightboxIndex(lightboxIndex + 1);
        }}
      />
    </>
  );
}

export function GalleryPage() {
  return (
    <>
      <section className="bg-sand text-pine-green overflow-x-clip">
        <div className="wrapper pt-40 pb-24 max-md:pt-28 max-md:pb-14">
          <Suspense fallback={<GalleryTabs active="Living" onChange={() => {}} />}>
            <GallerySection />
          </Suspense>
        </div>
      </section>
      <Footer />
    </>
  );
}
