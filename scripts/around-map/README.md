# "What's around" map

The site never calls a maps API at runtime. Everything is static:

- `lib/messages.json` → `Home.Around` holds the office and each landmark (name, lat/lng, drive/walk minutes, copy, photo).
- `public/home/mapc.webp` – 11.2 km square texture for the 3D desktop map (office at the centre).
- `public/home/around/map-t.webp` – flat 768×508 map (9 km wide, centre −2.0 km E / −0.3 km N of the office) for tablet/mobile.
- `lib/aroundGeo.ts` – turns lat/lng into pin positions for both maps.

Map data © OpenStreetMap contributors (ODbL). Drive/walk times came from the OSRM routing service
(router.project-osrm.org / routing.openstreetmap.de) for 9514 Alta Mira Dr, Dallas, TX 75218 (32.8256339, -96.6959819).

## Rebuilding the images

1. Fetch the data from Overpass (bbox `32.7752,-96.7687,32.8760,-96.6360`) into the working folder as:
   `roads2.json` (`way[highway~"^(motorway|trunk|primary|secondary|tertiary)(_link)?$"]`),
   `water2.json` (`way/relation[natural=water]`, `way[waterway~"river|stream|canal"]`, all with `out geom;`) and
   `roads.json` (residential/unclassified streets for the inner ±3.7 km, same `out geom;`).
2. `python3 render_maps.py` (needs Pillow) → writes `mapc.webp` and `map-t.webp` in the current folder.
3. Copy them to the paths above. If you change the view window, update the matching constants in `render_maps.py`,
   `lib/aroundGeo.ts` (`FLAT`) and `components/AroundMap.tsx` (`KM_PER_UNIT`, `ANCHOR`).
