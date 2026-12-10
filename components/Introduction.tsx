"use client";
import { gsap, ScrollTrigger, MorphSVGPlugin } from "@/lib/gsap";
import { useScope } from "@/lib/useScope";
import { Home } from "@/lib/messages";

void MorphSVGPlugin;

/* ---------- shared timing constants (from the original bundle) ---------- */
const SHOW = { opacity: 1, y: 0, x: 0, filter: "blur(0px)", ease: "power1.inOut", pointerEvents: "auto", overwrite: "auto" } as const;
const HIDE = { opacity: 0, y: "2rem", filter: "blur(4px)", ease: "power1.inOut", pointerEvents: "none", overwrite: "auto" } as const;
const T_START = 0, T_FADE_IN = 0.1, T_MORPH_AT = 0.15, T_MORPH_DUR = 0.33, T_S1_END = 0.22, T_FADE_OUT_AT = 0.68, T_FADE_OUT_DUR = 0.1;
const NUM2_AT = 0.33, NUM3_AT = 0.75, NUM_DUR = 0.14;
const SCRUB = { trigger: ".scroller", start: "top top", end: "bottom bottom", scrub: true } as const;
const pct = (n: number) => `${100 * n}% top`;

// Builds a rounded-rectangle clip path (as an SVG path "d" string) filling the given viewBox.
const roundedRectPath = (width: number, height: number, radius: number) => {
  const r = Math.min(radius, width / 2, height / 2);
  return `M${r},0 H${width - r} A${r},${r} 0 0 1 ${width},${r} V${height - r} A${r},${r} 0 0 1 ${width - r},${height} H${r} A${r},${r} 0 0 1 0,${height - r} V${r} A${r},${r} 0 0 1 ${r},0 Z`;
};
// Frame clip shapes - rectangular with rounded corners (START/END are identical since the frame's
// size/position change is already animated separately via CSS; only the crop shape is fixed here).
const BLOB1_START = roundedRectPath(612, 824, 36);
const BLOB1_END = roundedRectPath(612, 824, 36);
const BLOB2_START = roundedRectPath(563, 559, 36);
const BLOB2_END = roundedRectPath(563, 559, 36);

type Img = { className: string; href: string; width: number; height: number; x?: number; y?: number; preserveAspectRatio?: string; opacity: number };
const FRAME1_IMGS: Img[] = [
  { className: "morph1ImgA", href: "https://pub-1e975e515b6c46b9b238f5c847c06be6.r2.dev/images/4001university-42.webp", width: 900, height: 900, x: -144, y: -38, preserveAspectRatio: "xMidYMid slice", opacity: 1 },
  { className: "morph1ImgB", href: "https://pub-1e975e515b6c46b9b238f5c847c06be6.r2.dev/images/DSC06152.webp", width: 612, height: 824, preserveAspectRatio: "xMidYMid slice", opacity: 0 },
];
const FRAME2_IMGS: Img[] = [
  { className: "morph2ImgA", href: "https://pub-1e975e515b6c46b9b238f5c847c06be6.r2.dev/images/DSC06125.webp", width: 1100, height: 700, x: -260, y: -72, preserveAspectRatio: "xMidYMid slice", opacity: 1 },
  { className: "morph2ImgB", href: "https://pub-1e975e515b6c46b9b238f5c847c06be6.r2.dev/images/DSC06188.webp", width: 2000, height: 1000, x: -719, y: -221, preserveAspectRatio: "xMidYMid slice", opacity: 0 },
];

function MorphFrame({ frameId, className, viewBox, clipId, startPath, images }: { frameId: string; className: string; viewBox: string; clipId: string; startPath: string; images: Img[] }) {
  return (
    <div id={frameId} style={{ position: "absolute" }} className={className}>
      <svg viewBox={viewBox} preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <defs>
          <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
            <path d={startPath} />
          </clipPath>
        </defs>
        {images.map((im) => (
          <image key={im.className} className={im.className} href={im.href} x={im.x ?? 0} y={im.y ?? 0} width={im.width} height={im.height} preserveAspectRatio={im.preserveAspectRatio ?? "xMidYMid slice"} clipPath={`url(#${clipId})`} style={{ opacity: im.opacity }} />
        ))}
      </svg>
    </div>
  );
}

function ProgressNumbers({ count, className = "" }: { count: number; className?: string }) {
  return (
    <div className={`small text-green relative h-[1em] w-[2ch] leading-none ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className={`progress-num-${i + 1} absolute inset-0`}>{`0${i + 1}`}</span>
      ))}
    </div>
  );
}

function Screen1() {
  const t = Home.Introduction.Screen1;
  return (
    <div className="screen1 absolute inset-0 h-full w-full pt-20">
      <div className="wrapper">
        <div className="w-5/12 space-y-10 max-xl:w-1/2 max-lg:w-full">
          <p className="kicker preheading1 text-accent uppercase">{t.tag}</p>
          <h2 className="heading-2 heading1">{t.heading}</h2>
        </div>
      </div>
    </div>
  );
}
function Screen2() {
  const t = Home.Introduction.Screen2;
  return (
    <div className="screen2 absolute inset-0 h-full w-full pt-20">
      <div className="wrapper max flex justify-end">
        <div className="w-1/2 pt-15 max-lg:w-full max-lg:pt-[40vh]">
          <h2 className="heading-2 heading2">{t.heading}</h2>
        </div>
      </div>
    </div>
  );
}
function Screen3() {
  const t = Home.Introduction.Screen3;
  return (
    <div className="screen3 absolute inset-0 h-full w-full pt-20">
      <div className="wrapper flex flex-col pt-15 max-lg:pt-2">
        <h2 className="hero heading3 w-full uppercase max-xl:text-[7.5rem] max-lg:text-[5.375rem]">{t.heading}</h2>
        <div className="w-1/2 self-end pt-25 max-xl:w-5/12 max-xl:pt-0 max-lg:w-1/2 max-lg:pt-20">
          <p className="paragraph1 paragraph w-1/2 max-xl:w-3/5 max-lg:w-full">{t.paragraph}</p>
          <a href="/contact" className="link text-accent mt-10 inline-block">{t.cta}</a>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ desktop / tablet ------------------------------ */
function IntroDesktop() {
  const ref = useScope<HTMLElement>((g, Split) => {
    const sp = {
      preheading1: new Split(".preheading1", { type: "chars, words" }),
      heading1: new Split(".heading1", { type: "words" }),
      heading2: new Split(".heading2", { type: "words" }),
      heading3: new Split(".heading3", { type: "chars, words" }),
      paragraph1: new Split(".paragraph1", { type: "words" }),
    };
    g.set([sp.preheading1.chars, sp.heading1.words, sp.heading2.words, sp.heading3.chars, sp.paragraph1.words, ".link"], HIDE);
    g.set(".morphWrapper", { scale: 1.1, filter: "blur(4px)", opacity: 0 });
    g.set([".screen1", ".screen2", ".screen3"], { pointerEvents: "none" });
    g.set(".progress-num-1", { y: 0, opacity: 1, filter: "blur(0px)" });
    g.set([".progress-num-2", ".progress-num-3"], { y: "1rem", opacity: 0, filter: "blur(4px)" });

    const laptop = window.matchMedia("(max-width: 1440px)").matches;
    const tablet = window.matchMedia("(max-width: 1120px)").matches;
    const sizes = {
      desktop: { w1: "20rem", h1: "27rem", r1: "16.66%", t1: "14%", w2: "35rem", h2: "35rem", l2: "0", b2: "20%" },
      laptop: { w1: "15rem", h1: "20rem", r1: "16.66%", t1: "14%", w2: "26.375rem", h2: "26.188rem", l2: "0", b2: "20%" },
      tablet: { w1: "30vh", h1: "35vh", r1: "0", t1: "5vh", w2: "42vh", h2: "42vh", l2: "-2vh", b2: "55vh" },
    };
    const s = sizes[tablet ? "tablet" : laptop ? "laptop" : "desktop"];

    const master = g.timeline({ scrollTrigger: SCRUB }).set(".screen1", { pointerEvents: "auto" }).to(".morphWrapper", { scale: 1, filter: "blur(0px)", opacity: 1, ease: "power1.inOut", duration: T_FADE_IN }, T_START);
    master
      .to("#morphClip1 path", { morphSVG: BLOB1_END, ease: "none", duration: T_MORPH_DUR }, T_MORPH_AT)
      // Frame2 renders above frame1 while it's the small accent photo (screen1); once it grows into
      // the dominant image (screen2) frame1 becomes the smaller accent and should sit on top instead.
      .set("#frame2", { zIndex: 0 }, T_MORPH_AT)
      .to("#frame1", { width: s.w1, right: s.r1, top: s.t1, height: s.h1, ease: "power1.inOut", duration: T_MORPH_DUR }, T_MORPH_AT)
      .to(".morph1ImgA", { opacity: 0, duration: T_MORPH_DUR }, T_MORPH_AT)
      .to(".morph1ImgB", { opacity: 1, duration: T_MORPH_DUR }, T_MORPH_AT)
      .to(".morph2ImgA", { opacity: 0, duration: T_MORPH_DUR }, T_MORPH_AT)
      .to(".morph2ImgB", { opacity: 1, duration: T_MORPH_DUR }, T_MORPH_AT)
      .to("#morphClip2 path", { morphSVG: BLOB2_END, ease: "none", duration: T_MORPH_DUR }, T_MORPH_AT)
      .to("#frame2", { width: s.w2, left: s.l2, bottom: s.b2, height: s.h2, ease: "power1.inOut", duration: T_MORPH_DUR }, T_MORPH_AT)
      .to(".morphWrapper", { xPercent: tablet ? "0" : "-100", ease: "power1.inOut", duration: T_MORPH_DUR }, T_MORPH_AT);
    master.set(".screen1", { pointerEvents: "none" }).set(".screen2", { pointerEvents: "auto" });
    master
      .to(".morphWrapper", { scale: 1.1, filter: "blur(4px)", opacity: 0, ease: "power1.inOut", duration: T_FADE_OUT_DUR }, T_FADE_OUT_AT)
      .to({}, { duration: 1 - T_FADE_OUT_AT })
      .set(".screen2", { pointerEvents: "none" })
      .set(".screen3", { pointerEvents: "auto" });

    const tl1 = g.timeline({ paused: true }).to(sp.preheading1.chars, { ...SHOW, duration: 0.7, stagger: 0.1 }, 0).to(sp.heading1.words, { ...SHOW, duration: 0.7, stagger: 0.05 }, 0);
    const tl2 = g.timeline({ paused: true }).to(sp.heading2.words, { ...SHOW, duration: 0.7, stagger: 0.05 }, 0);
    const tl3 = g.timeline({ paused: true }).to(sp.heading3.chars, { ...SHOW, duration: 0.7, stagger: 0.05 }, 0).to(sp.paragraph1.words, { ...SHOW, duration: 0.9, stagger: 0.05 }, 0).to(".link", { ...SHOW, duration: 0.9 }, 0);
    const playOnRange = (start: string, end: string, tl: gsap.core.Timeline) =>
      ScrollTrigger.create({ trigger: ".scroller", start, end, onEnter: () => tl.play(), onLeave: () => tl.reverse(), onEnterBack: () => tl.play(), onLeaveBack: () => tl.reverse() });
    playOnRange(pct(T_START), pct(T_S1_END), tl1);
    playOnRange(pct(0.33), pct(0.6), tl2);
    playOnRange(pct(0.75), "bottom top", tl3);

    g.timeline({ scrollTrigger: SCRUB })
      .to(".progress-fill", { width: "100%", ease: "none", duration: 1 }, 0)
      .to(".progress-num-1", { y: "-1rem", opacity: 0, filter: "blur(4px)", ease: "power1.inOut", duration: NUM_DUR }, NUM2_AT)
      .to(".progress-num-2", { y: 0, opacity: 1, filter: "blur(0px)", ease: "power1.inOut", duration: NUM_DUR }, NUM2_AT)
      .to(".progress-num-2", { y: "-1rem", opacity: 0, filter: "blur(4px)", ease: "power1.inOut", duration: NUM_DUR }, NUM3_AT)
      .to(".progress-num-3", { y: 0, opacity: 1, filter: "blur(0px)", ease: "power1.inOut", duration: NUM_DUR }, NUM3_AT);

    g.to(".leafs", { repeat: -1, yoyo: true, duration: 4, ease: "power1.inOut", rotate: 5 });
    g.to(".intro-parallax", { scrollTrigger: { trigger: ".scroller", start: `bottom-=${window.innerHeight} top`, end: "bottom top", scrub: true }, y: "10rem", ease: "power1.inOut" });
  });

  return (
    <section id="Introduction" ref={ref} className="relative max-md:hidden">
      <div className="scroller text-cream relative h-[900vh] overflow-clip">
        <div className="to-pine-green isolate sticky top-0 left-0 flex h-screen w-full items-center overflow-clip bg-radial-[at_bottom_right] from-[#3E562E]">
          <img src="/home/introduction/leafs.webp" alt="Background" width={1921} height={1280} className="leafs pointer-events-none absolute top-0 right-[-10%] h-screen w-screen origin-top-right scale-120 object-cover object-center opacity-40 mix-blend-multiply" />
          <div className="intro-parallax absolute inset-0">
            <div className="morphs absolute inset-0 h-full w-full">
              <div className="wrapper relative flex h-full justify-end">
                <div className="morphWrapper relative h-full w-1/2 max-lg:w-full">
                  <MorphFrame frameId="frame1" className="absolute top-0 right-0 z-1 h-full w-150 max-xl:w-103 max-lg:h-[50vh] max-lg:top-auto max-lg:bottom-10 max-lg:-right-10" viewBox="0 0 612 824" clipId="morphClip1" startPath={BLOB1_START} images={FRAME1_IMGS} />
                  <MorphFrame frameId="frame2" className="absolute z-2 bottom-25 -left-6 h-81 w-62 shadow-2xl max-xl:w-42 max-lg:bottom-10 max-lg:left-4 max-lg:h-[26vh]" viewBox="0 0 563 559" clipId="morphClip2" startPath={BLOB2_START} images={FRAME2_IMGS} />
                </div>
              </div>
            </div>
            <Screen1 />
            <Screen2 />
            <Screen3 />
            <div className="absolute bottom-20 left-20 flex items-center gap-5 max-lg:bottom-10 max-lg:left-10">
              <div className="bg-green relative h-px w-70">
                <div className="progress-fill bg-accent absolute top-0 left-0 h-full w-0" />
              </div>
              <ProgressNumbers count={3} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- mobile --------------------------------- */
const MF = ".introduction-mobile";
const MU = `${MF} .scroller-mobile`;
const MSHOW = { opacity: 1, y: 0, filter: "blur(0px)", ease: "power1.inOut", pointerEvents: "auto", overwrite: "auto" } as const;
const MHIDE = { opacity: 0, y: "2rem", filter: "blur(4px)", ease: "power1.inOut", pointerEvents: "none", overwrite: "auto" } as const;
const IMG_IN = { opacity: 1, filter: "blur(0px)", scale: 1.1, ease: "power1.inOut" } as const;
const IMG_OUT = { opacity: 0, filter: "blur(4px)", scale: 1, ease: "power1.inOut" } as const;
const at = (frac: number, dist: number) => `top+=${Math.round(frac * dist)} top`;

function MobileImage({ className, viewBox, clipId, clipPath, href }: { className: string; viewBox: string; clipId: string; clipPath: string; href: string }) {
  return (
    <div className={`mobile-image ${className}`}>
      <svg viewBox={viewBox} preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full overflow-visible">
        <defs><clipPath id={clipId} clipPathUnits="userSpaceOnUse"><path d={clipPath} /></clipPath></defs>
        <image href={href} x="0" y="0" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" clipPath={`url(#${clipId})`} />
      </svg>
    </div>
  );
}

function IntroMobile() {
  const ref = useScope<HTMLElement>((g, Split) => {
    const sp = {
      pre: new Split(`${MF} .mobile-preheading1`, { type: "chars, words" }),
      h1: new Split(`${MF} .mobile-heading1`, { type: "words" }),
      h2: new Split(`${MF} .mobile-heading2`, { type: "words" }),
      h3: new Split(`${MF} .mobile-heading3`, { type: "chars, words" }),
      p1: new Split(`${MF} .mobile-paragraph1`, { type: "words" }),
    };
    const h = document.querySelector<HTMLElement>(MU)?.offsetHeight ?? 0;
    const dist = h > 0 ? Math.max(1, h - window.innerHeight) : Math.max(1, 600 * (window.innerHeight / 100) - window.innerHeight);
    g.set([sp.pre.chars, sp.h1.words, sp.h2.words, sp.h3.chars, sp.p1.words, `${MF} .mobile-link`], MHIDE);
    g.set(`${MF} .mobile-image`, IMG_OUT);
    g.set(`${MF} .progress-num-1`, { y: 0, opacity: 1, filter: "blur(0px)" });
    g.set([2, 3, 4, 5].map((n) => `${MF} .progress-num-${n}`), { y: "1rem", opacity: 0, filter: "blur(4px)" });
    const toggle = (tl: gsap.core.Timeline, start: string, end: string) => {
      const st = ScrollTrigger.create({ trigger: MU, start, end, onEnter: () => tl.play(), onLeave: () => tl.reverse(), onEnterBack: () => tl.play(), onLeaveBack: () => tl.reverse() });
      if (st.isActive) tl.play();
    };
    [2, 4].forEach((n) => {
      const tl = g.timeline({ paused: true }).to(`${MF} .screen${n} .mobile-image`, { ...IMG_IN, duration: 0.7, stagger: 0.03 });
      toggle(tl, at((n - 1) * 0.2, dist), at(0.2 * n, dist));
    });
    toggle(g.timeline({ paused: true }).to(sp.pre.chars, { ...MSHOW, duration: 0.7, stagger: 0.1 }, 0).to(sp.h1.words, { ...MSHOW, duration: 0.7, stagger: 0.05 }, 0), "top top", at(0.15, dist));
    toggle(g.timeline({ paused: true }).to(sp.h2.words, { ...MSHOW, duration: 0.7, stagger: 0.05 }, 0), at(0.4, dist), at(0.55, dist));
    toggle(g.timeline({ paused: true }).to(sp.h3.chars, { ...MSHOW, duration: 0.7, stagger: 0.05 }, 0).to(sp.p1.words, { ...MSHOW, duration: 0.9, stagger: 0.05 }, 0).to(`${MF} .mobile-link`, { ...MSHOW, duration: 0.9 }, 0), at(0.8, dist), "bottom bottom");

    const prog = g.timeline({ scrollTrigger: { trigger: MU, start: "top top", end: "bottom bottom", scrub: true } });
    prog.to(`${MF} .progress-fill`, { width: "100%", ease: "none", duration: 1 }, 0);
    for (let n = 1; n < 5; n++) {
      const a = 0.2 * n;
      prog.to(`${MF} .progress-num-${n}`, { y: "-1rem", opacity: 0, filter: "blur(4px)", ease: "power1.inOut", duration: 0.12 }, a)
        .to(`${MF} .progress-num-${n + 1}`, { y: 0, opacity: 1, filter: "blur(0px)", ease: "power1.inOut", duration: 0.12 }, a);
    }
    g.to(`${MF} .leafs`, { repeat: -1, yoyo: true, duration: 4, ease: "power1.inOut", rotate: 5 });
    ScrollTrigger.refresh();
  });

  const t = Home.Introduction;
  return (
    <section id="IntroductionMobile" ref={ref} className="introduction-mobile relative hidden max-md:block">
      <div className="scroller-mobile text-cream relative h-[600vh] overflow-clip">
        <div className="sticky-mobile to-pine-green sticky top-0 left-0 flex h-screen w-full items-center overflow-clip bg-radial-[at_bottom_right] from-[#3E562E]">
          <img src="/home/introduction/leafs.webp" alt="Background" className="leafs absolute top-0 right-[-10%] h-screen w-[120vw] max-w-none origin-top-right object-cover opacity-40 mix-blend-multiply" />
          <div className="screen1 absolute inset-0 h-full w-full">
            <div className="wrapper flex h-full flex-col justify-center">
              <p className="kicker mobile-preheading1 text-accent mb-5 uppercase">{t.Screen1.tag}</p>
              <h2 className="heading-2 mobile-heading1 text-cream text-[2.25rem]">{t.Screen1.heading}</h2>
            </div>
          </div>
          <div className="screen2 absolute inset-0 h-full w-full">
            <div className="wrapper relative flex h-full justify-end">
              <div className="relative h-full w-full">
                <MobileImage className="absolute top-1/2 right-0 w-64 -translate-y-1/2" viewBox="0 0 612 824" clipId="introMobileClip1" clipPath={BLOB1_START} href="https://pub-1e975e515b6c46b9b238f5c847c06be6.r2.dev/images/4001university-42.webp" />
                <MobileImage className="absolute top-1/2 left-0 w-46" viewBox="0 0 563 559" clipId="introMobileClip2" clipPath={BLOB2_START} href="https://pub-1e975e515b6c46b9b238f5c847c06be6.r2.dev/images/DSC06125.webp" />
              </div>
            </div>
          </div>
          <div className="screen3 absolute inset-0 h-full w-full">
            <div className="wrapper flex h-full items-center">
              <h2 className="heading-2 mobile-heading2 text-cream text-[2.25rem]">{t.Screen2.heading}</h2>
            </div>
          </div>
          <div className="screen4 absolute inset-0 h-full w-full">
            <div className="wrapper relative flex h-full justify-end">
              <div className="relative h-full w-full">
                <MobileImage className="absolute top-1/6 right-0 w-46" viewBox="0 0 612 824" clipId="introMobileClip3" clipPath={BLOB1_END} href="https://pub-1e975e515b6c46b9b238f5c847c06be6.r2.dev/images/DSC06152.webp" />
                <MobileImage className="absolute top-[40%] left-0 w-75" viewBox="0 0 563 559" clipId="introMobileClip4" clipPath={BLOB2_END} href="https://pub-1e975e515b6c46b9b238f5c847c06be6.r2.dev/images/DSC06188.webp" />
              </div>
            </div>
          </div>
          <div className="screen5 absolute inset-0 h-full w-full">
            <div className="wrapper flex h-full flex-col justify-center gap-15 px-2">
              <h2 className="hero mobile-heading3 text-cream leading-[1.1] uppercase">{t.Screen3.heading}</h2>
              <div className="w-3/4 self-end">
                <p className="paragraph mobile-paragraph1 text-cream">{t.Screen3.paragraph}</p>
                <a href="/contact" className="mobile-link link text-accent mt-10 inline-block uppercase">{t.Screen3.cta}</a>
              </div>
            </div>
          </div>
          <div className="absolute top-23 left-6 flex items-center gap-5">
            <div className="bg-green relative h-px w-32"><div className="progress-fill bg-accent absolute top-0 left-0 h-full w-0" /></div>
            <ProgressNumbers count={5} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Introduction() {
  return (
    <>
      <IntroDesktop />
      <IntroMobile />
    </>
  );
}
