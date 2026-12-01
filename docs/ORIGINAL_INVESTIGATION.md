# Belgrade Arbor (belgradearbor.rs/en) — Investigation Report

Source of truth: live site inspected with Playwright at 1440×900, its HTML/RSC payload, CSS bundle and the
de-minified JS chunks (Turbopack output). Reference screenshots live in `.investigation/orig/`.

## 1. Stack of the original
| Concern | Original implementation |
|---|---|
| Framework | Next.js (App Router, Turbopack), next-intl (`/en`, `/sr`) |
| CSS | Tailwind CSS **v4** (compiled), custom utility classes `.hero .huge .heading-1/2/3 .paragraph .kicker .small .detail .link .menu .wrapper` |
| Smooth scroll | **Lenis** `{smoothWheel:true, duration:2}` driven by `gsap.ticker`, `lenis.on('scroll', ScrollTrigger.update)` |
| Animation | **GSAP 3** + ScrollTrigger + **SplitText** + **MorphSVGPlugin** + `@gsap/react` `useGSAP` |
| 3D | **React Three Fiber / three / drei** — only the "What's around" map (see §4). The big 3D tower is a separate route `/en/3d` (not on the homepage). |
| Sliders | keen-slider (residence / amenities galleries) |
| Misc | Radix checkbox, Awwwards badge (fixed right), HubSpot/GTM/FB analytics (not reproduced) |

## 2. Design tokens
* **Fonts**: `Work Sans` (300–600, body) and **PP Editorial Old** (Regular, Ultralight, Ultralight Italic) – all font files were downloaded from the site's public static assets.
* **Colours**: vanilla `#fdfbef` (page bg) · pine-green `#2e3a26` · golden `#a68150` · sand `#f4f0db` · cream `#fff4d6` · cream-dark `#ccbf99` · navy `#314759` · green `#60735c` · accent `#e7fd55` · intro gradient `radial at bottom-right #3E562E → #2e3a26` · installment/panel gradient `#3E562E → #2F3A26` · footer gradient `to top #8AB6D2 → vanilla`.
* **Fluid root size**: `html{font-size}` = 16px (≤2560) · `.83vw` (≤1920) · **`1.11vw` (≤1440)** · `2.08vw` (≤1120 & ≤850) · `4.1vw` (≤600). All sizes are rem so the whole layout scales with viewport width.
* **Breakpoints** (Tailwind max-variants): `2xl`=1601, `xl`=1441, `lg`=1121, `md`=601, `sm`=481.
* **Type scale** (desktop): hero 10rem/1 · huge 20rem/1 (light) · heading-1 6.25rem · heading-2 3.5rem/1.1em +.02em · heading-3 2rem · paragraph 1rem/1.2em · kicker 1.25rem · small .875rem · detail 1.125rem/500 · link uppercase .1em tracking underline.
* `.wrapper`: `max-width 117.5rem; padding-inline 4rem` (2.25rem ≤lg, 1.5rem ≤md).

## 3. Page structure (1440×900 measured offsets, total height 23 682 px)
| # | Section | top | height | Notes |
|---|---|---|---|---|
| 0 | Hero (`h-svh`) | 0 | 900 | loader → video → H1 |
| 1 | **Introduction** | 900 | 8100 (`900vh`, sticky) | 3 screens, morphing blobs |
| 2 | Location | 9000 | 900 | bg + video card |
| 3 | Around | 9900 | 1074 | **R3F map**, hover list |
| 4 | Residences | 10974 | 900 | |
| 5 | ResidenceOptions | 11874 | 900 | keen-slider gallery |
| 6 | BusinessSpaces | 12774 | 905 | |
| 7 | BusinessSpacesOptions | 13679 | 900 | |
| 8 | Roots | 14579 | 900 | masked images, mouse parallax |
| 9 | Amenities | 15479 | 900 | |
| 10 | AmenitiesOptions | 16379 | 900 | width-reveal slider |
| 11 | Horizontal | 17279 | 4460 (pin) | pinned horizontal scroll |
| 12 | Installment | 21739 | 900 | |
| 13 | Footer | 22639 | 1044 | |

Desktop (>1120) / tablet / mobile (≤600) use different components for Residence/Business/Amenities options and Introduction (mobile is a separate 600vh sticky scroller, Roots has a 400vh mobile variant).

## 4. Per-section animation & interaction behaviour
**Global**
* Fixed header pill (`max-w-160`, `#1F261E/80`, blur) — hides on scroll-down at ≤lg; Menu button expands the pill (grid-rows 0fr→1fr) revealing 8 links with roll-over hover (`heading-3`, accent italic), language ENG/SRB and Inquire button.
* Fixed **2D canvas cursor trail** (desktop ≥1121px): 10 spring "trails" × 10 nodes, stroke `hsla(34.19,34.96%,48.24%,.2)`, composite `lighter`, `friction .5 / dampening .1 / tension .98`, spring `0.4 + i/10*0.025`.
* Page transition: pine-green curtain `scaleY` 0→1 (bottom origin) + main `y:-50vh`, `power2.inOut`, 1 s.
* Text reveals: SplitText (`fade-up`: `opacity:0,y:110%`, words stagger .06 / chars .025, `power3.out`, .9 s, trigger `top 88%`); lines wrapped in `overflow:hidden`.
* Section pattern ("bg sections"): `.trigger` clip-path `inset(0 100% 0 0)`→`inset(0)` 1.7s `power2.inOut` at `top 70%`; `.background` scale 1.1→1; scrubbed parallax `.background top += 20rem`, `.portrait top += 10rem`; `.videoWrap` clip reveal (1.2s, delay 1.3s, scale 1.1→1) with lazy `<video>` (IntersectionObserver, 400px margin).
* Awwwards "Site of the Day" badge fixed at right-centre.

**Hero** – Fullscreen loader (`bg-vanilla`, logo symbol, 0→100 % counter over 2 s, thin progress bar) → fades out, `hero.mp4` plays (muted, no loop) and Lenis starts (it is stopped until then). On `ended`: "BELGRADE ARBOR" (`huge`, `10.5vw`, sand) fades in char-by-char at the bottom (`y 2rem→0`, stagger .05). Mobile uses `hero-m.webm`.

**Introduction** (desktop, `900vh` + sticky 100vh, radial green bg + `leafs.webp` multiply @40 % swinging ±5° yoyo 4 s). One master timeline scrubbed over the whole scroller:
* `0–.1` `.morphWrapper` scale 1.1→1, blur 4→0, opacity 0→1.
* `.15–.48` **MorphSVGPlugin** morphs two clip-paths (frame1: rounded blob → skewed card; frame2 → different blob), frames resize (`20rem×27rem` @ right 16.66 % top 14 % / `35rem²` @ left 0 bottom 20 %), image A→B cross-fades, wrapper `xPercent:-100`.
* `.68–.78` wrapper scale 1.1 / blur / fade out.
* Three text screens played by ScrollTrigger on/off ranges (0–.22, .33–.60, .75–end): chars/words `y:2rem→0, blur 4→0, opacity` with `power1.inOut` stagger (.1 chars / .05 words), reversed on leave.
* Bottom-left progress line (`w-70`) fill 0→100 % + counter 01/02/03 cross-fading at .33 and .75.
* `.intro-parallax` y→10rem during the last viewport.
* Screen 1: kicker "BELGRADE ARBOR DESIGN" + h2 + "Explore in 3D" outline button; Screen 2: right half h2 + button; Screen 3: giant `hero` "A New Chapter in Prestigious Living" + paragraph + underlined link.

**Location** – bg image + 20 % black, `videoWrap` card (aspect 1.43, r 1.25rem) at left, paragraph + huge "LOCATION" bottom right.

**Around (R3F)** – Left (≥1121): "What's around" kicker, six names (`heading-2`, golden) with overflow roll (`group-hover:-translate-y-full` + italic duplicate rising from `120 %`), animated 2px pine-green marker bar, detail panel (name, car/walk minutes, description) cross-fading 220ms. Right: 70vw 16:9 **WebGL canvas**:
* camera `[0,-0.2,4.5] fov45`, fog `#FDFBEF 4→8`, ambient 1 + directional `[10,0,20]×10`.
* Group rotated `[-π/2·0.7, 0, 0.35π]`, scale 1.2, position `[0,1.28,0.44]`; mouse eases rotation (`x += (target-x)*.08`, target adds `0.02*my`, `0.03*mx`).
* `7×7` plane with **custom ShaderMaterial**: texture `mapc.webp` + soft circular "light" (`uRadius .05, uSoftness .05, uStrength .9`) following UV hover, eased `uHover`.
* Arbor building = box `[0.03,0.3,0.03]` colour `#A68150` rot-z 1.09 plus a drei `<Html>` pin (`arbor-pin.svg`).
* 6 `<Html center>` markers (pin / airport icon, name, hover → scale 1.3 + 16:9 photo card popping from `scale-0`, `origin-bottom`) bound to the same `hoveredIndex` as the list. Positions `[-2.7,-0.9] [-2.02,-1.24] [-2.15,-1.38] [-2.4,-1.45] [-2.55,-1.23] [-2.38,-0.4]`.
* Feathered SVG mask (`feGaussianBlur σ24`) on the canvas wrapper. Entry: `.reveal-image` clip `inset(0 0 100% 0)`→0, `.reveal-content` `inset(100% 0 0 0)`→0, 1.2s.

**Residences / BusinessSpaces / Amenities** – the "bg section" pattern above (different bg image, video widths 160 %/180 %/200 %).

**ResidenceOptions** – Left list of 5 types (hover roll + marker bar), "view all" link, units-available counter (300 ms delayed cross-fade via `useDelayedValue`), Submit-request button; right 55vw keen-slider gallery (loop; prev/next circle buttons, scrubbed `y 10 %` parallax, scale 1.2). Slide change maps to type and vice-versa. Entry: clip reveals + `reveal-image-zoom` 1.1→1.
**BusinessSpacesOptions** – dark variant: image left (55vw, `business-options.webp`, heading-1 "Business spaces" overlay), gradient panel right, list of 4 wings (accent), units + description, "Find out more" button.
**AmenitiesOptions** – list of 4 amenities; the active image wipes in via **width transition 0 → 100 %** (`transition-[width]`, z-index swap), click toggles; parallax `y:10%`.

**Roots** (navy) – kicker (scrub parallax y −10rem→+5rem), `huge` "YOUR ROOTS" chars fly in from `x:100vw` (stagger .1, 1.7 s), three SVG-masked media (`mask1-3.svg`, one is `image1.mp4`) grow via `maskSize:0→` (stagger .3, delay 2 s) and follow the mouse with `gsap.quickTo` (strengths .09/.06/.035, 1.2 s `power3`), description + outline button.

**Horizontal** – pinned `100vh`, `end:+= 2·(imgW − vw)`, scrub; `horizontal.webp` (3342 px wide) translated `x: 0 → −(scrollWidth−vw)`; three cloud PNG layers (`1/2/3.webp`) drift left at −10/−20/−30 %; markers "A"/"B"; heading "VIEW FROM ABOVE" chars blur-in then blur-out at .3 of the timeline; two vanilla half-panels slide away (`width→0`) at `top 70%`.

**Installment** – 55vw image left (parallax top ±10rem, clip reveal, zoom 1.1→1) + green gradient panel right with 5 phases list (20/20/20/30/10 %, italic accent percentages) + "Building permit" fill button (PDF).

**Footer** – blue→vanilla gradient, newsletter form (First/Last name, Email, consent checkbox, "Let's begin"), nav list, socials, disclaimer + phone, `front.webp` building (parallax y +10rem scrub), `tree-l/r.webp`, big "BELGRADE ARBOR" `heading-1`, ©. `.fadeElement` from `{opacity:0,y:2rem,x:-2rem}` stagger .1.

## 5. Assets recovered (all public, downloaded to `/tmp/orig/public` → `public/`)
Images (WebP): `home/introduction/{leafs,image1-4}`, `home/location/location`, `home/around/{tosin,savremena,west,airportcity,hangar,aerodrom,map-t}`, `home/mapc` (map texture), `home/residences/residences-hero`, `home/residences-options/1-12`, `home/business/business`, `home/business-options/business-options`, `home/roots/{image2,image3}` + `mask1-3.svg`, `home/amenities/amenities-bg`, `home/amenities-options/{rooftop,fitness,parking,interior}`, `home/horizontal/{horizontal,1,2,3}`, `home/installment/{image,image-t}`, `home/footer/{front,tree-l,tree-r}`; `icons/arbor-pin.svg`.
Video: `home/hero.mp4` (9 MB), `hero-m.webm`, `location.mp4`, `business.mp4`, `residences/interior.mp4`, `amenities/amenities.mp4`, `roots/image1.mp4`.
Fonts: Work Sans woff2 ×2 (latin / latin-ext), PP Editorial Old ×3 `.otf`.
3D: **no GLB/model on the homepage** – the only WebGL scene is the textured map plane described above. All geometry is procedural; the texture is `mapc.webp`.

## 6. Things that are intentionally not reproduced
Analytics/HubSpot/GTM, the `/api/newsletter` backend, the Serbian locale, sub-pages (3D explorer, residences, contact …) and the page-transition router integration (curtain animation is implemented as a reusable component but only the homepage exists).

## 7. Implementation & QA status (what is actually verified)
Verified in the running dev build (Playwright, 1440×900 unless noted), comparing against the live site:
* **Layout parity** – every section's top/height equals the original (Introduction 900/8100, Location 9000, Around 9900/1074 … Horizontal 17279/4460, Installment 21739, Footer 22639) and total document height is identical (23 682 px).
* **Pixel diff** at 19 scroll stops (`.investigation/orig` vs `.investigation/mine`): mean abs-diff ≈1–3/255 for Introduction, Around, ResidenceOptions, BusinessOptions, AmenitiesOptions, Installment; larger values only where videos/scrubbed or time-based animations were captured at different moments.
* **Horizontal pin**: bounding rects of image, markers, 3 clouds are identical to the pixel at the same scroll offset.
* **Interactions tested**: loader counter → video → title reveal at `ended`; menu expand; cursor-trail canvas draws; R3F map renders (canvas 864×486 like the original), list↔pin hover linking + photo card; residence list↔keen-slider linking; no console/page errors.
* **Responsive**: no horizontal overflow at 375 and 1024; mobile Introduction/Roots use the original's dedicated 600vh/400vh scrollers.

Known gaps / not verified against the original:
* Tablet and mobile variants of ResidenceOptions / BusinessSpacesOptions / AmenitiesOptions and the tablet "Around" map are *adapted* from the desktop components (the original lazy-loads separate chunks that were not captured at desktop width) – they are not pixel-matched.
* Awwwards badge, analytics, newsletter API, routing/page-transition and sub-pages are not implemented.
* MorphSVG/ScrollTrigger timing was ported 1:1 from the bundle, but intermediate scrub frames were only spot-checked (stops at 12 %, 33 %, 50 %, 90 % of the intro).

## 8. Stillform sections (stillform.homes) appended after "Installment plan"
Cloned from "Not every space needs to be grand." through the "Step inside." tour (footer "Space, considered." excluded; Belgrade Arbor's own footer follows).
* `components/stillform/ApTransition.tsx` – 160vh section overlapping the previous one by 50vh: two cloud layers rise (scrub .8), white mask-gradient wash, then the serif heading reveals char-by-char (`textReveal01`, masked chars `yPercent:110`, `expo.out`).
* `components/stillform/ResidenceTwo.tsx` – pinned 500 % scroller: clip-path card grows to full-bleed (white→#EDE6D6), then a stepped paused timeline (`hidden/s0..s3` labels driven by pin progress via `tweenTo`) moves three image cards between hero/main/prev/next slots with text pieces rising, plus a counter column. Uses `gsap.matchMedia` for desktop vs mobile slot layouts.
* `components/stillform/ResidenceTour.tsx` – pinned card expands to full-bleed, copy/CTA animate in, tap-hint pulse; CTA text-roll (`hoverReveal`). The original CTA routes to a separate `/tour` page (a three.js walkthrough, not part of the homepage) – here it is an inert anchor.
* Fonts: Familjen Grotesk + Instrument Serif (self-hosted); the sections use `.still-scope`, which pins Tailwind's spacing/text tokens to px because this project's root font-size is fluid.
* Verified at 1440×900: section heights identical to the original (1440 / 5400 / 1800 px) and visually matching at 17 scroll stops; at 375px heights identical (650 / 4872 / 1624).

## 9. Mobile / tablet pass
The original swaps components below 1121px, so those were captured at 375/900px and ported:
* **What's around** (≤1120): flat map with tappable dots + keen-slider card carousel (`AroundTablet.tsx`).
* **Residence / Business / Amenities options**: ≤600 image + bottom dropdown panel; 601–1120 full-bleed image with two floating cards (`OptionVariants.tsx`). The tablet *Amenities* layout was inferred from the Residence/Business tablet code (its chunk was not read).
* Fonts moved to CSS `@font-face` with the original `unicode-range` subsets (accented characters now render in the brand font).
* Verified: mobile section heights equal the original (Around 1041, options 838/838/853, Installment top 21 764); no horizontal overflow at 320–1120px; no console errors.

## 10. Contact and About-the-investor pages, mapped into the site
New routes: `/contact` and `/about-the-investor` (+ `POST /api/contact/[kind]`).
* **Shell** – `SiteShell` (Lenis, header, cursor trail, green curtain page transition) now lives in `app/layout.tsx`; `NavLink` routes internal links through it (same-page anchors scroll smoothly, other routes play the original's `scaleY` curtain + `y:-50vh` transition). The home hero scrolls to `/#Section` after its loader. The contact page has no footer, like the original.
* **Contact** (`components/pages/ContactPage.tsx`) – left cover with mouse-parallax image (`quickTo`, .05), tabs Request / Callback / Business (sliding connectors, grey theme + `bg-dark-grey` for Business), react-hook-form + zod validation with the original messages, call-time select, consents, thank-you state, `?tab=` deep link. Business tab hidden-child spacing matched so the section height equals the original (1144px).
* **About** (`components/pages/AboutPage.tsx`) – hero parallax, two masked-image statements, desktop Projects (two pinned scrollers, 10×vh, wipe-width image swaps) and the tablet/mobile variant (dropdown panel), footer. Section tops/heights identical to the original at 1440 and 375.
* **Mapping** – header/menu/footer: Home → `/`, Contact → `/contact`, About the investor → `/about-the-investor`, Residences/Business/Retail/Location/Amenities → `/#Section`; Inquire and the residence "Submit a request" CTAs → `/contact`; About hero CTA → `/contact?tab=business`. "3D Experience" stays inert (page not cloned).
* **Not wired**: delivery of enquiries (the API route validates and returns `{ok:true}` with a TODO for CRM/e-mail), `/privacy-policy`, Serbian locale.
* Fix found while testing: drei `<Html>` map markers threw on route change, so the map is unmounted one tick before navigation (`site:leave` event).
