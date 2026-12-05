import { Home } from "./messages";

const KM_PER_DEG = 111.32;
const office = Home.Around.office;

/** Kilometres east (dx) and north (dy) of the office. */
export function offsetKm(lat: number, lng: number) {
  return {
    dx: (lng - office.lng) * KM_PER_DEG * Math.cos((office.lat * Math.PI) / 180),
    dy: (lat - office.lat) * KM_PER_DEG,
  };
}

/** Pulls a point toward the office along its true bearing so it is at most `maxKm` away (far landmarks sit on the map edge). */
export function clampKm(dx: number, dy: number, maxKm: number) {
  const r = Math.hypot(dx, dy);
  return r > maxKm ? { dx: (dx * maxKm) / r, dy: (dy * maxKm) / r } : { dx, dy };
}

// The flat tablet/mobile map image (public/home/around/map-t.webp) was rendered for this window,
// in km relative to the office: centre (cx, cy), width wkm, aspect 768 x 508.
const FLAT = { cx: -2.0, cy: -0.3, wkm: 9.0, w: 768, h: 508, inset: 0.07 };

/** Position of a place on the flat map, in % of the image. Places outside the window sit on its edge along their true bearing. */
export function flatMapPct(lat: number, lng: number) {
  const { cx, cy, wkm, w, h, inset } = FLAT;
  const hkm = (wkm * h) / w;
  const o = offsetKm(lat, lng);
  const toPct = (dx: number, dy: number) => ({ x: (dx - cx) / wkm + 0.5, y: 0.5 - (dy - cy) / hkm });
  const p = toPct(o.dx, o.dy);
  const s = toPct(0, 0); // office, always inside the window
  const lo = inset, hi = 1 - inset;
  let t = 1;
  if (p.x < lo) t = Math.min(t, (s.x - lo) / (s.x - p.x));
  if (p.x > hi) t = Math.min(t, (hi - s.x) / (p.x - s.x));
  if (p.y < lo) t = Math.min(t, (s.y - lo) / (s.y - p.y));
  if (p.y > hi) t = Math.min(t, (hi - s.y) / (p.y - s.y));
  return { left: (s.x + (p.x - s.x) * t) * 100, top: (s.y + (p.y - s.y) * t) * 100 };
}
