"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Mask } from "./Mask";

const HEADING = ["A different", "way to stay."];
const APARTMENT = [
  {
    image: { src: "https://pub-1e975e515b6c46b9b238f5c847c06be6.r2.dev/images/DSC06169.webp", alt: "Interior living space", position: "50% 50%" },
    eyebrow: "",
    lines: ["Everything", "within reach."],
    copy: "A considered space for everyday living. Thoughtfully arranged rooms, warm materials, and the essentials for a comfortable stay.",
    details: "",
  },
  {
    image: { src: "https://pub-1e975e515b6c46b9b238f5c847c06be6.r2.dev/images/untitled-23.webp", alt: "Bedroom interior", position: "50% 50%" },
    eyebrow: "",
    lines: ["Slow mornings,", "softly lit."],
    copy: "A room that asks nothing of you but rest.",
    details: "",
  },
  {
    image: { src: "https://pub-1e975e515b6c46b9b238f5c847c06be6.r2.dev/images/finalSMfirstset-45.webp", alt: "Architectural pool design", position: "45% 50%" },
    eyebrow: "",
    lines: ["Bespoke Aquatic", "Architecture"],
    copy: "Transforming private estates into timeless sanctuaries of serene water.",
    details: "",
  },
];
const N = APARTMENT.length;
const pad = (n: number) => String(n).padStart(2, "0");
const mainIndex = (step: number) => (step === 0 ? 0 : step - 1);

type Box = { left: number; top: number; width: number; height: number; borderRadius: number; opacity: number };
const SMALL = { borderRadius: 18 };
const LAYOUT: Record<"desktop" | "mobile", Record<"hero" | "main" | "prev" | "next" | "out" | "wait", Box>> = {
  desktop: {
    hero: { left: 0, top: 0, width: 100, height: 100, borderRadius: 0, opacity: 1 },
    main: { left: 27, top: 3.4, width: 45, height: 93.2, borderRadius: 28, opacity: 1 },
    prev: { left: 16.6, top: 3.4, width: 8.6, height: 18, ...SMALL, opacity: 1 },
    next: { left: 74, top: 78.6, width: 8.6, height: 18, ...SMALL, opacity: 1 },
    out: { left: 16.6, top: 3.4, width: 8.6, height: 18, ...SMALL, opacity: 0 },
    wait: { left: 74, top: 78.6, width: 8.6, height: 18, ...SMALL, opacity: 0 },
  },
  mobile: {
    hero: { left: 0, top: 0, width: 100, height: 100, borderRadius: 0, opacity: 1 },
    main: { left: 4, top: 3, width: 92, height: 50, borderRadius: 28, opacity: 1 },
    prev: { left: 4, top: 84, width: 22, height: 12, ...SMALL, opacity: 1 },
    next: { left: 74, top: 84, width: 22, height: 12, ...SMALL, opacity: 1 },
    out: { left: 4, top: 84, width: 22, height: 12, ...SMALL, opacity: 0 },
    wait: { left: 74, top: 84, width: 22, height: 12, ...SMALL, opacity: 0 },
  },
};
const toVars = (b: Box) => ({ left: `${b.left}%`, top: `${b.top}%`, width: `${b.width}%`, height: `${b.height}%`, borderRadius: b.borderRadius, opacity: b.opacity });
const PIN_PERCENT = 130 + 110 * N + 40;

/** Pinned scroll-driven gallery: a full-bleed photo shrinks into a card, then a three-room carousel steps with scroll. */
export function ResidenceTwo() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const stage = root.querySelector<HTMLElement>(".ap-stage")!;
      const imgs = gsap.utils.toArray<HTMLElement>(".ap-img", root);
      const inners = gsap.utils.toArray<HTMLElement>(".ap-img-inner", root);
      const heroPieces = gsap.utils.toArray<HTMLElement>(".ap-hero-piece", root);
      const heroScrim = root.querySelector<HTMLElement>(".ap-hero-scrim");
      const texts = gsap.utils.toArray<HTMLElement>(".ap-text", root).map((t) => gsap.utils.toArray<HTMLElement>(".ap-piece", t));
      const label = root.querySelector<HTMLElement>(".ap-label");
      const countCol = root.querySelector<HTMLElement>(".ap-count-col");
      let current = -1;
      const labelFor = (s: number) => (s < 0 ? "hidden" : `s${s}`);
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 1024px), (orientation: landscape) and (max-height: 500px) and (max-width: 1023px)",
          mobile: "(max-width: 1023px)",
        },
        (ctx) => {
          const isDesktop = !!ctx.conditions?.desktop;
          const L = isDesktop ? LAYOUT.desktop : LAYOUT.mobile;
          let tween: gsap.core.Tween | undefined;

          // which slot a card occupies at a given carousel step
          const slot = (card: number, step: number): Box => {
            if (step === 0) return card === 0 ? L.hero : L.wait;
            const d = card - (step - 1);
            return d <= -2 ? L.out : d === -1 ? L.prev : d === 0 ? L.main : d === 1 ? L.next : L.wait;
          };

          imgs.forEach((el, i) => gsap.set(el, { ...toVars(slot(i, 0)), zIndex: N - i }));
          gsap.set(inners, { scale: (i: number) => (i === 0 ? 1 : 1.2) });
          gsap.set(heroPieces, { yPercent: 110, opacity: 0 });
          gsap.set(heroScrim, { opacity: 0 });
          texts.forEach((t) => gsap.set(t, { yPercent: 110, opacity: 0 }));
          gsap.set(label, { opacity: 0 });

          // 1) scrubbed intro: card grows to full-bleed, background fades white → beige
          gsap
            .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: stage, start: "top top", end: "+=100%", scrub: 0.8, invalidateOnRefresh: true } })
            .fromTo(imgs[0], { clipPath: isDesktop ? "inset(24% 32% 24% 32% round 28px)" : "inset(30% 8% 30% 8% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power2.inOut", duration: 1 }, 0)
            .fromTo(inners[0], { scale: 1.3 }, { scale: 1, ease: "power2.inOut", duration: 1 }, 0)
            .fromTo(stage, { backgroundColor: "#FFFFFF" }, { backgroundColor: "#EDE6D6", duration: 0.4 }, 0.6);

          // 2) stepped timeline (one label per step), driven by the pin's progress
          const tl = gsap.timeline({ paused: true });
          tl.addLabel("hidden", 0);
          tl.fromTo(heroPieces, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.09, ease: "power3.out", immediateRender: false }, 0);
          // Fade the contrast shadow in alongside the hero text, once the photo is full-bleed.
          tl.fromTo(heroScrim, { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "power3.out" }, 0);
          // Bring in the first room copy as the lead image reaches its full-bleed state
          // so the transition feels immediate on both desktop and mobile.
          tl.to(texts[0], { yPercent: 0, opacity: 1, duration: 0.55, stagger: 0.05, ease: "power3.out" }, 0.72);
          tl.addLabel("s0", 1);
          for (let step = 1; step <= N; step++) {
            const t = 1 + (step - 1) * 1.2;
            const first = step === 1;
            imgs.forEach((el, card) => {
              const from = slot(card, step - 1);
              const to = slot(card, step);
              if (from !== to) {
                const entering = from === L.wait && to === L.next;
                tl.to(el, { ...toVars(to), duration: first && card === 0 ? 1.1 : 0.9, ease: "power3.inOut" }, entering && first ? t + 0.6 : t);
              }
              const s0 = card === mainIndex(step - 1) ? 1 : 1.2;
              const s1 = card === mainIndex(step) ? 1 : 1.2;
              if (s0 !== s1) tl.to(inners[card], { scale: s1, duration: 0.9, ease: "power3.inOut" }, t);
            });
            if (mainIndex(step) !== mainIndex(step - 1)) {
              tl.set(imgs[mainIndex(step)], { zIndex: 3 }, t);
              tl.set(imgs[mainIndex(step - 1)], { zIndex: 2 }, t);
            }
            if (first) tl.fromTo(heroPieces, { yPercent: 0, opacity: 1 }, { yPercent: -110, opacity: 0, duration: 0.4, stagger: 0.05, ease: "power2.in", immediateRender: false }, t);
            if (first) tl.to(heroScrim, { opacity: 0, duration: 0.4, ease: "power2.in" }, t);
            if (!first) tl.fromTo(texts[step - 2], { yPercent: 0, opacity: 1 }, { yPercent: -110, opacity: 0, duration: 0.2, stagger: 0.03, ease: "power2.in", immediateRender: false }, t);
            if (!first) tl.to(texts[step - 1], { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: "power3.out" }, t + 0.35);
            if (first) tl.to(label, { opacity: 1, duration: 0.6 }, t + 0.6);
            else tl.to(countCol, { yPercent: -(100 / N) * (step - 1), duration: 0.6, ease: "power3.inOut" }, t);
            tl.set({}, {}, t + 1.2);
            tl.addLabel(`s${step}`, t + 1.2);
          }
          tl.seek(labelFor(current));

          ScrollTrigger.create({
            trigger: stage,
            start: "top top",
            end: `+=${PIN_PERCENT}%`,
            pin: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress * PIN_PERCENT;
              const a = (p - 100 - 30) / 110;
              const s = a >= 0.6 ? Math.min(N, Math.floor(a - 0.6) + 1) : p >= 90 ? 0 : -1;
              if (s !== current) {
                current = s;
                tween?.kill();
                tween = tl.tweenTo(labelFor(s), { ease: "none" });
              }
            },
          });
        },
      );
      return () => mm.revert();
    },
    { scope: ref, revertOnUpdate: true },
  );

  return (
    <section ref={ref} id="residence-02" className="still-scope relative z-30 w-full bg-[#EDE6D6] text-[#2A2725]">
      <div className="ap-stage relative h-screen w-full overflow-hidden bg-white text-[#2A2725]">
        <div className="absolute inset-0">
          {APARTMENT.map((a) => (
            <div key={a.image.src} className="ap-img absolute overflow-hidden">
              <img src={a.image.src} alt={a.image.alt} loading="lazy" decoding="async" className="ap-img-inner h-full w-full object-cover will-change-transform" style={{ objectPosition: a.image.position }} />
            </div>
          ))}
          <div
            aria-hidden
            className="ap-hero-scrim pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[75%] bg-[radial-gradient(ellipse_120%_100%_at_bottom_left,_rgba(0,0,0,0.75)_0%,_rgba(0,0,0,0.45)_35%,_rgba(0,0,0,0.12)_60%,_rgba(0,0,0,0)_80%)]"
          />
          <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col gap-4 p-6 text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.7),0_1px_4px_rgba(0,0,0,0.55)] tab:p-8 desk:gap-5 desk:p-12 landscape-short:gap-2 landscape-short:p-6">
            <Mask>
              <p className="ap-hero-piece text-[10px] uppercase tracking-[0.2em]">Residence 02</p>
            </Mask>
            <h2 className="font-editorialOld text-[clamp(44px,12vw,88px)] leading-[0.92] tracking-[-0.05em] desk:text-[7vw] landscape-short:text-[7vw]">
              {HEADING.map((l) => (
                <Mask key={l}>
                  <span className="ap-hero-piece block">{l}</span>
                </Mask>
              ))}
            </h2>
          </div>
          <div className="absolute inset-x-[6%] bottom-[8%] top-auto desk:bottom-[24%] desk:left-[74%] desk:right-[3%] desk:top-[18%] landscape-short:bottom-[14%] landscape-short:left-[73%] landscape-short:right-[3%] landscape-short:top-[12%]">
            {APARTMENT.map((a) => (
              <div key={a.image.src} className="ap-text absolute inset-0 flex flex-col justify-end gap-3 desk:justify-center desk:gap-5 landscape-short:gap-2">
                {a.eyebrow ? (
                  <Mask>
                    <p className="ap-piece text-[10px] uppercase tracking-[0.2em]">{a.eyebrow}</p>
                  </Mask>
                ) : null}
                <h2 className="font-editorialOld text-[clamp(24px,6.5vw,44px)] leading-[0.98] tracking-[-0.04em] desk:text-[2.8vw] landscape-short:text-[2.8vw]">
                  {a.lines.map((l) => (
                    <Mask key={l}>
                      <span className="ap-piece block">{l}</span>
                    </Mask>
                  ))}
                </h2>
                <Mask>
                  <p className="ap-piece max-w-[384px] text-xs leading-[1.5] tracking-[-0.01em] tab:text-sm landscape-short:text-[11px] landscape-short:leading-[1.4]">{a.copy}</p>
                </Mask>
                {a.details ? (
                  <Mask>
                    <p className="ap-piece text-[10px] uppercase leading-[1.6] tracking-[0.16em] opacity-70 landscape-short:text-[9px]">{a.details}</p>
                  </Mask>
                ) : null}
              </div>
            ))}
          </div>
          <div className="ap-label absolute bottom-[3.4%] left-[2.6%] z-20 hidden items-center gap-4 text-[11px] uppercase tracking-[0.18em] desk:flex landscape-short:flex">
            <span>IMAGES</span>
            <span className="flex items-center gap-1 tabular-nums">
              <span className="block h-[1.4em] overflow-hidden leading-[1.4em]">
                <span className="ap-count-col flex flex-col">
                  {APARTMENT.map((a, i) => (
                    <span key={a.eyebrow} className="block h-[1.4em] leading-[1.4em]">{pad(i + 1)}</span>
                  ))}
                </span>
              </span>
              <span className="opacity-50">/ {pad(N)}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
