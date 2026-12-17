"use client";
import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useLenis } from "./SmoothScroll";

type Member = { name: string; role: string; bio: string; img: string };

const IMG_BASE = "https://pub-1e975e515b6c46b9b238f5c847c06be6.r2.dev/our-team";

const TEAM: Member[] = [
  {
    name: "Traci Flores",
    role: "President & Founder",
    bio: "Leads the company's vision and operations, bringing creativity, leadership, and a passion for exceptional craftsmanship to every project.",
    img: `${IMG_BASE}/1.png`,
  },
  {
    name: "Michael Anderson",
    role: "Project Manager",
    bio: "Oversees project timelines, budgets, and daily operations, ensuring every project runs smoothly from start to finish.",
    img: `${IMG_BASE}/2.png`,
  },
  {
    name: "James Carter",
    role: "Lead Architect & Designer",
    bio: "Transforms ideas into thoughtful designs, combining functionality, aesthetics, and architectural excellence.",
    img: `${IMG_BASE}/3.png`,
  },
  {
    name: "David Mitchell",
    role: "Construction Manager",
    bio: "Supervises on-site construction, coordinates contractors, and maintains the highest standards of quality and safety.",
    img: `${IMG_BASE}/4.png`,
  },
  {
    name: "Sarah Bennett",
    role: "Client Relations Director",
    bio: "Works closely with clients, understands their needs, and ensures a seamless and personalized experience throughout the project.",
    img: `${IMG_BASE}/5.png`,
  },
];

const N = TEAM.length;
const SEGMENTS = N - 1;
const pad = (n: number) => String(n).padStart(2, "0");

/** Clips its child to a single line so the inner element can rise/fall without visible overflow. */
function Clip({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={className ? `block overflow-hidden ${className}` : "block overflow-hidden"}>{children}</span>;
}

// Virtual-time span of one transition inside the stepped timeline (see below) - a budget for
// sequencing sub-animations. STEP_DURATION (the real seconds tweenTo() takes to scrub between
// labels) is set equal to SEG so every offset/duration written below reads as an actual second.
const SEG = 2.4;
const STEP_DURATION = SEG;
// how far (as a % of the portrait's own clipped box) the outgoing/incoming portrait glides
const SLIDE_OUT = -60;
const SLIDE_IN = 60;

/**
 * Full-bleed, pinned "one person at a time" team reveal.
 * Person #1 fades/cascades in once the section reaches the viewport; scrolling further steps
 * the pin through the rest of the team. The layout itself never moves - only the portrait glides
 * out to the left while the next one glides in from the right, and the copy reveals itself in
 * three slow, deliberate beats: title, then subtitle, then description.
 */
export function OurTeam() {
  const root = useRef<HTMLElement>(null);
  const lenisRef = useLenis();
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;
      const stage = section.querySelector<HTMLElement>(".team-stage");
      if (!stage) return;

      const cards = gsap.utils.toArray<HTMLElement>(".team-card", section);
      const medias = gsap.utils.toArray<HTMLElement>(".team-media-inner", section);
      const glows = gsap.utils.toArray<HTMLElement>(".team-glow", section);
      const pieces = cards.map((c) => gsap.utils.toArray<HTMLElement>(".team-piece", c));
      const underlines = gsap.utils.toArray<HTMLElement>(".team-underline", section);
      const bignums = gsap.utils.toArray<HTMLElement>(".team-bignum", section);
      const indexLabel = section.querySelector<HTMLElement>(".team-index");
      const dots = gsap.utils.toArray<HTMLElement>(".team-dot", section);

      const setActiveDot = (i: number) => dots.forEach((d, di) => d.classList.toggle("is-active", di === i));
      const setIndexLabel = (i: number) => {
        if (indexLabel) indexLabel.textContent = pad(i + 1);
      };

      // resting state: the card frame itself never moves - only each person's portrait, copy,
      // and underline fade in/out in place. Portraits rest off to the right, ready to glide in.
      // Everyone starts hidden; the entrance below reveals #1.
      gsap.set(cards, { zIndex: (i: number) => N - i });
      gsap.set(medias, { opacity: 0, xPercent: SLIDE_IN });
      gsap.set(glows, { opacity: 0, scale: 0.8 });
      pieces.forEach((group) => gsap.set(group, { opacity: 0, y: 18 }));
      gsap.set(underlines, { scaleX: 0 });
      bignums.forEach((n) => gsap.set(n, { opacity: 0 }));
      setActiveDot(0);
      setIndexLabel(0);

      // 2) paused, labeled timeline: one chunk per transition between consecutive people. Each
      // chunk glides the outgoing person's portrait off to the left while the next one glides in
      // from the right, then reveals the new copy in three slow, deliberate beats - title, then
      // subtitle, then description (with the underline growing in just after the subtitle).
      // NOTE: every .fromTo() below sets immediateRender: false - otherwise GSAP applies each
      // tween's "from" state to the DOM the instant it's constructed (not when the playhead
      // reaches it), and since adjacent loop iterations share the same targets, construction
      // order (not timeline position) would win and scramble the resting state.
      const tl = gsap.timeline({ paused: true });
      tl.addLabel("0", 0);
      for (let i = 0; i < SEGMENTS; i++) {
        const t = i * SEG;
        const [title, subtitle, description] = pieces[i + 1];
        // outgoing: portrait glides away to the left as it fades, copy fades out together, underline retracts
        tl.to(medias[i], { opacity: 0, xPercent: SLIDE_OUT, duration: 0.78, ease: "power2.inOut" }, t)
          .to(glows[i], { opacity: 0, scale: 0.8, duration: 0.66, ease: "power2.inOut" }, t)
          .to(bignums[i], { opacity: 0, duration: 0.6, ease: "power2.inOut" }, t)
          .to(pieces[i], { opacity: 0, y: -12, duration: 0.42, stagger: 0.03, ease: "power2.inOut" }, t)
          .to(underlines[i], { scaleX: 0, duration: 0.33, ease: "power2.inOut" }, t)
          .set(cards[i + 1], { zIndex: N + i }, t)
          // incoming portrait: glides in from the right, clearly visible against the outgoing one leaving
          .fromTo(medias[i + 1], { opacity: 0, xPercent: SLIDE_IN }, { opacity: 1, xPercent: 0, duration: 1.02, ease: "power2.out", immediateRender: false }, t + 0.36)
          .fromTo(glows[i + 1], { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 1.08, ease: "power2.out", immediateRender: false }, t + 0.39)
          .fromTo(bignums[i + 1], { opacity: 0 }, { opacity: 0.06, duration: 0.9, ease: "power2.out", immediateRender: false }, t + 0.42)
          // copy reveals one beat at a time: title, subtitle, (underline), description
          .fromTo(title, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.54, ease: "power3.out", immediateRender: false }, t + 0.78)
          .fromTo(subtitle, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.54, ease: "power3.out", immediateRender: false }, t + 1.11)
          .fromTo(underlines[i + 1], { scaleX: 0 }, { scaleX: 1, duration: 0.66, ease: "power2.out", immediateRender: false }, t + 1.38)
          .fromTo(description, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", immediateRender: false }, t + 1.59);
        tl.addLabel(String(i + 1), t + SEG);
      }

      let current = 0;
      let tween: gsap.core.Tween | undefined;
      const goToStep = (step: number) => {
        if (step === current) return;
        current = step;
        tween?.kill();
        tween = tl.tweenTo(String(step), { duration: STEP_DURATION, ease: "power1.inOut" });
        setActiveDot(step);
        setIndexLabel(step);
      };

      // `entranceDone` guards the stepped timeline above: on a fast/large scroll (e.g. a mobile
      // flick) the pin can engage and compute a step > 0 before the one-time entrance reveal (1,
      // below) has finished, and since both timelines animate the same elements, the later one
      // would silently overwrite (and corrupt) the in-flight entrance tween. We hold off stepping
      // until it completes, then immediately catch up to wherever the user has actually scrolled.
      let entranceDone = false;
      const syncToScroll = () => {
        if (!st) return;
        const step = Math.min(SEGMENTS, Math.max(0, Math.round(st.progress * SEGMENTS)));
        goToStep(step);
      };

      const st = ScrollTrigger.create({
        trigger: stage,
        start: "top top",
        end: `+=${SEGMENTS * 100}%`,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          if (!entranceDone) return;
          const step = Math.min(SEGMENTS, Math.max(0, Math.round(self.progress * SEGMENTS)));
          goToStep(step);
        },
      });
      scrollTriggerRef.current = st;

      // 1) one-time entrance: person #1's portrait glides in from the right, then their details
      // reveal in the same slow, stepwise beats as every later transition.
      const [entranceTitle, entranceSubtitle, entranceDescription] = pieces[0];
      gsap
        .timeline({
          scrollTrigger: { trigger: section, start: "top 78%", toggleActions: "play none none none" },
          onComplete: () => {
            entranceDone = true;
            syncToScroll();
          },
        })
        .to(medias[0], { opacity: 1, xPercent: 0, duration: 1.02, ease: "power3.out" }, 0)
        .to(glows[0], { opacity: 1, scale: 1, duration: 1.14, ease: "power2.out" }, 0.06)
        .to(bignums[0], { opacity: 0.06, duration: 0.84, ease: "power2.out" }, 0.18)
        .to(entranceTitle, { opacity: 1, y: 0, duration: 0.54, ease: "power3.out" }, 0.54)
        .to(entranceSubtitle, { opacity: 1, y: 0, duration: 0.54, ease: "power3.out" }, 0.87)
        .to(underlines[0], { scaleX: 1, duration: 0.66, ease: "power2.out" }, 1.14)
        .to(entranceDescription, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 1.35);

      return () => {
        st.kill();
        tl.kill();
        tween?.kill();
        scrollTriggerRef.current = null;
      };
    },
    { scope: root },
  );

  const goTo = (index: number) => {
    const st = scrollTriggerRef.current;
    if (!st) return;
    const target = st.start + (index / SEGMENTS) * (st.end - st.start);
    const lenis = lenisRef.current;
    if (lenis) lenis.scrollTo(target, { duration: 1.3 });
    else window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <section ref={root} id="our-team" className="bg-pine-green text-cream relative w-full">
      <div className="team-stage relative h-[100svh] w-full overflow-hidden">
        {TEAM.map((m, i) => (
          <div
            key={m.name}
            className="team-card absolute inset-0 flex items-center pt-28 pb-24 max-lg:flex-col max-lg:justify-center max-lg:gap-6 max-lg:pt-32 max-lg:pb-28 max-md:pt-28 max-md:pb-24"
          >
            {/* giant faint logo, purely decorative depth layer */}
            <span
              aria-hidden
              className="team-bignum pointer-events-none absolute top-1/2 left-1/2 w-[42vw] -translate-x-1/2 -translate-y-1/2 select-none max-lg:w-[55vw]"
            >
              <img
                src="/logo/logo-for-light-bg_png.png?v=20261217"
                alt=""
                draggable={false}
                className="h-auto w-full"
              />
            </span>

            {/* portrait: pinned to the full stage height on desktop (ignoring the card's own
                vertical padding) so the figure can be larger and its base touches the true
                bottom edge of the viewport; stays a normal stacked flex item on mobile. */}
            <div className="relative flex h-full w-[48%] items-end justify-center max-lg:h-[44svh] max-lg:w-full lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[50%]">
              <div aria-hidden className="team-glow absolute h-[55%] w-[65%] rounded-full bg-golden/25 blur-[90px]" />
              {/* clips the horizontal slide so an outgoing/incoming portrait never bleeds into the copy column */}
              <div className="relative h-[85%] w-full overflow-hidden lg:h-[96%]">
                <div className="team-media-inner absolute inset-0 flex h-full items-end justify-center will-change-transform">
                  <img
                    src={m.img}
                    alt={m.name}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-full w-auto object-contain object-bottom grayscale contrast-110 brightness-105 drop-shadow-[0_35px_45px_rgba(0,0,0,0.4)] select-none"
                    draggable={false}
                  />
                </div>
              </div>
            </div>

            {/* copy */}
            <div className="relative z-10 flex w-[52%] flex-col gap-4 pr-[6%] pl-[4%] max-lg:w-full max-lg:items-center max-lg:px-8 max-lg:text-center max-md:px-6 lg:ml-auto">
              <Clip>
                <h2 className="team-piece font-editorialOld text-[clamp(2.25rem,4.2vw,4.25rem)] leading-[1.03]">{m.name}</h2>
              </Clip>
              <Clip>
                <p className="team-piece detail text-cream-dark block tracking-[0.12em] uppercase">{m.role}</p>
              </Clip>
              <span aria-hidden className="team-underline bg-golden/70 block h-px w-16 origin-left max-lg:mx-auto" />
              <p className="team-piece paragraph text-cream/75 max-w-md max-lg:max-w-sm">{m.bio}</p>
            </div>
          </div>
        ))}

        {/* progress chrome: counter + clickable dots, always on top */}
        <div className="pointer-events-none absolute inset-x-0 bottom-8 z-20 flex items-center justify-between px-[6%] max-md:px-6">
          <div className="flex items-baseline gap-2">
            <span className="team-index font-editorialOld text-cream text-2xl">01</span>
            <span className="small text-cream/50 tracking-[0.2em]">/ {pad(N)}</span>
          </div>
          <div className="pointer-events-auto flex gap-3">
            {TEAM.map((m, i) => (
              <button
                key={m.name}
                type="button"
                aria-label={`Go to ${m.name}`}
                onClick={() => goTo(i)}
                className="team-dot h-2 w-2 cursor-pointer rounded-full bg-cream/25 transition-all duration-300 hover:bg-cream/60"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
