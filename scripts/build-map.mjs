// Turns a states GeoJSON into the small SVG path table used by the map.
// Usage: node scripts/build-map.mjs path/to/states_india.geojson
// Source used: https://github.com/mraxays/india-states.geojson (MIT)
import { readFileSync, writeFileSync } from "node:fs";
import { geoMercator, geoPath } from "d3-geo";
import { topology } from "topojson-server";
import { merge, neighbors } from "topojson-client";
import { presimplify, quantile, simplify } from "topojson-simplify";
import clip from "polygon-clipping";

const SLUG = {
  "Andaman & Nicobar Island": "andaman-and-nicobar-islands",
  "Arunanchal Pradesh": "arunachal-pradesh",
  "Dadara & Nagar Havelli": "dadra-nagar-haveli-daman-diu",
  "Daman & Diu": "dadra-nagar-haveli-daman-diu",
  "Jammu & Kashmir": "jammu-and-kashmir",
  "NCT of Delhi": "delhi",
  Kerala: "keralam",
};
const slugOf = (n) => SLUG[n] ?? n.toLowerCase().replaceAll(" ", "-");

// The source predates the 2019 reorganisation, so Ladakh is cut out with a
// simplified line along the UT boundary. It is schematic, not survey grade.
const LADAKH = [[[
  [72.0, 38], [72.0, 36.2], [73.55, 35.75], [73.75, 35.2], [74.15, 35.1], [74.6, 34.85],
  [75.0, 34.68], [75.4, 34.45], [75.55, 34.22], [75.85, 33.98], [76.05, 33.75],
  [76.35, 33.5], [76.75, 33.25], [76.9, 32.9], [78, 32], [82, 32], [82, 38], [72.0, 38],
]]];

const src = JSON.parse(readFileSync(process.argv[2], "utf8"));
const feats = [];
for (const f of src.features) {
  const slug = slugOf(f.properties.st_nm);
  const mp = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  if (slug === "jammu-and-kashmir") {
    // Bits cut off from the main body of J&K by the schematic line belong with Ladakh.
    const bbox = (p) => { const xs = p[0].map((q) => q[0]), ys = p[0].map((q) => q[1]); return (Math.max(...xs) - Math.min(...xs)) * (Math.max(...ys) - Math.min(...ys)); };
    const [body, ...bits] = clip.difference(mp, LADAKH).sort((a, b) => bbox(b) - bbox(a));
    feats.push({ slug, mp: [body] });
    feats.push({ slug: "ladakh", mp: clip.union(clip.intersection(mp, LADAKH), ...bits.map((b) => [b])) });
  } else feats.push({ slug, mp });
}
const fc = {
  type: "FeatureCollection",

  features: feats.map(({ slug, mp }) => ({
    type: "Feature", properties: { slug },
    geometry: { type: "MultiPolygon", coordinates: mp },
  })),
};
let topo = presimplify(topology({ s: fc }, 1e5));
topo = simplify(topo, quantile(topo, 0.022));

const W = 640, H = 720;
const groups = {};
for (const g of topo.objects.s.geometries) (groups[g.properties.slug] ??= []).push(g);
const planarArea = (r) => r.reduce((a, p, i) => { const q = r[(i + 1) % r.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
const out = Object.entries(groups).map(([slug, gs]) => {
  const m = merge(topo, gs);
  // d3 treats rings as spherical: outer rings must be clockwise
  m.coordinates = m.coordinates.map((poly) => poly.map((ring, i) => {
    const ccw = planarArea(ring) > 0;
    return (i === 0) === ccw ? [...ring].reverse() : ring;
  }));
  return { slug, m };
});
const all = { type: "FeatureCollection", features: out.map((o) => ({ type: "Feature", geometry: o.m })) };
const path = geoPath(geoMercator().fitExtent([[8, 8], [W - 8, H - 8]], all)).digits(1);
// Greedy colouring so that no two neighbours share an atlas tint.
const geoms = topo.objects.s.geometries;
const near = neighbors(geoms);
const touching = {};
geoms.forEach((g, i) => { for (const j of near[i]) (touching[g.properties.slug] ??= new Set()).add(geoms[j].properties.slug); });
const tint = {};
for (const { slug } of [...out].sort((a, b) => (touching[b.slug]?.size ?? 0) - (touching[a.slug]?.size ?? 0))) {
  const taken = new Set([...(touching[slug] ?? [])].map((s) => tint[s]));
  const uses = [0, 1, 2, 3, 4].map((k) => Object.values(tint).filter((t) => t === k).length);
  tint[slug] = [0, 1, 2, 3, 4].filter((k) => !taken.has(k)).sort((a, b) => uses[a] - uses[b])[0] ?? 0;
}
const table = {};
for (const { slug, m } of out) {
  const biggest = m.coordinates.map((c) => ({ type: "Polygon", coordinates: c })).sort((a, b) => path.area(b) - path.area(a))[0];
  table[slug] = { d: path(m), c: path.centroid(biggest).map((n) => +n.toFixed(1)), a: Math.round(path.area(m)), k: tint[slug] };
}
writeFileSync("data/map-paths.json", JSON.stringify({ width: W, height: H, states: table }));
console.log(Object.keys(table).length, "regions,", JSON.stringify(table).length, "bytes");
