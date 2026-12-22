"use client";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import shapes from "@/data/map-paths.json";
import type { Alliance } from "@/lib/types";
import { ALLIANCE_LABEL, ALLIANCE_VAR, people, rupees } from "@/lib/site";

export interface MapState {
  slug: string; name: string; native: string; kind: string; capital: string; oneLiner: string; pop: number;
  cm?: string; cmParty?: string; head: string; headTitle: string; alliance: Alliance; hdi?: number; hdiRank?: number; gsdp?: number; gsdpRank?: number;
  products: string[]; people: string[]; question: string;
}
type Shape = { d: string; c: number[]; a: number; k: number };
const SHAPES = shapes.states as Record<string, Shape>;
const MODES = [["atlas", "Atlas"], ["power", "Who governs"], ["hdi", "Human development"], ["gsdp", "Economy size"]] as const;
type Mode = (typeof MODES)[number][0];
const BINS = { hdi: [0.65, 0.69, 0.72, 0.755], gsdp: [1, 5, 15, 25] };
const BIN_TEXT = {
  hdi: ["below 0.650", "0.650 to 0.689", "0.690 to 0.719", "0.720 to 0.754", "0.755 and above"],
  gsdp: ["under ₹1 lakh crore", "1 to 5", "5 to 15", "15 to 25", "over 25"],
};
/** Too small to tap on the map, so they also get a round marker. */
const TINY = ["chandigarh", "delhi", "puducherry", "lakshadweep", "dadra-nagar-haveli-daman-diu", "goa", "sikkim", "tripura", "andaman-and-nicobar-islands"];
const LABEL: Record<string, string[]> = {
  "jammu-and-kashmir": ["Jammu and", "Kashmir"], "himachal-pradesh": ["Himachal"], "uttar-pradesh": ["Uttar Pradesh"], "madhya-pradesh": ["Madhya Pradesh"], "andhra-pradesh": ["Andhra", "Pradesh"], "arunachal-pradesh": ["Arunachal"], "west-bengal": ["West", "Bengal"], "tamil-nadu": ["Tamil", "Nadu"],
};
const NUDGE: Record<string, [number, number]> = { "andhra-pradesh": [-22, 12], keralam: [-1, -6], "west-bengal": [5, 6], assam: [-8, 0], gujarat: [8, -4], "arunachal-pradesh": [-6, -2], maharashtra: [-14, 0], jharkhand: [-4, 2], haryana: [2, 6], odisha: [-2, 2] };
const NO_LABEL = new Set([...TINY, "manipur", "mizoram", "nagaland", "meghalaya"]);

function binOf(mode: "hdi" | "gsdp", v?: number) { return v === undefined ? undefined : BINS[mode].filter((b) => v >= b).length; }
function fillOf(mode: Mode, s: MapState) {
  if (mode === "atlas") return `var(--t${SHAPES[s.slug].k})`;
  if (mode === "power") return ALLIANCE_VAR[s.alliance];
  const b = binOf(mode, s[mode]);
  return b === undefined ? "var(--central)" : `var(--s${b})`;
}

export function IndiaMap({ states, children }: { states: MapState[]; children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>("atlas");
  const [picked, setPicked] = useState<string | null>(null);
  const [hover, setHover] = useState<{ slug: string; x: number; y: number } | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const bySlug = useMemo(() => Object.fromEntries(states.map((s) => [s.slug, s])), [states]);
  const sel = picked ? bySlug[picked] : null;
  const hov = hover ? bySlug[hover.slug] : null;

  const pick = (slug: string) => {
    setPicked(slug);
    // On narrow screens the panel sits under the map, so bring it into view.
    if (window.matchMedia("(max-width: 1023px)").matches) requestAnimationFrame(() => panel.current?.scrollIntoView({ block: "start" }));
  };
  const events = (slug: string) => ({
    onClick: () => pick(slug),
    onPointerMove: (e: React.PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = box.current!.getBoundingClientRect();
      setHover({ slug, x: Math.min(e.clientX - r.left, r.width - 190), y: e.clientY - r.top });
    },
    onPointerLeave: () => setHover(null),
  });
  const detail = (s: MapState) =>
    mode === "hdi" ? (s.hdi ? `HDI ${s.hdi.toFixed(3)}, rank ${s.hdiRank}` : "HDI not published separately")
    : mode === "gsdp" ? (s.gsdp ? `${rupees(s.gsdp)}, rank ${s.gsdpRank}` : "No figure")
    : mode === "power" ? `${ALLIANCE_LABEL[s.alliance]}${s.cmParty ? `, led by ${s.cmParty}` : ""}` : s.capital;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,1fr)]">
      <div className="min-w-0">
        <div role="group" aria-label="Colour the map by" className="flex flex-wrap gap-2">
          {MODES.map(([id, label]) => (
            <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)} className={`rounded-full border px-4 py-1.5 font-medium ${mode === id ? "border-ink bg-ink text-paper" : "border-line bg-paper hover:border-ink"}`}>{label}</button>
          ))}
        </div>
        <Legend mode={mode} states={states} />
        <div ref={box} className="relative mt-3">
          <svg viewBox={`0 0 ${shapes.width} ${shapes.height}`} className="mx-auto block h-auto max-h-[78vh] w-full" role="group" aria-label="Map of India. Pick a state or union territory.">
            {states.map((s) => (
              <path key={s.slug} d={SHAPES[s.slug].d} fill={fillOf(mode, s)} className="map-state" role="button" tabIndex={0} aria-label={`${s.name}. ${detail(s)}`} aria-pressed={picked === s.slug}
                {...events(s.slug)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(s.slug); } }}
                onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setHover({ slug: s.slug, x: 12, y: 12 }); }} onBlur={() => setHover(null)} />
            ))}
            {TINY.map((slug) => bySlug[slug] && (
              <g key={slug} {...events(slug)} className="cursor-pointer" aria-hidden>
                <circle cx={SHAPES[slug].c[0]} cy={SHAPES[slug].c[1]} r="11" fill="transparent" />
                <circle cx={SHAPES[slug].c[0]} cy={SHAPES[slug].c[1]} r="4" fill={fillOf(mode, bySlug[slug])} stroke="var(--ink)" strokeWidth="1.4" />
              </g>
            ))}
            {[hover?.slug, picked].map((slug, i) => slug && <path key={i} d={SHAPES[slug].d} className="map-outline" />)}
            {states.filter((s) => !NO_LABEL.has(s.slug)).map((s) => {
              const [x, y] = SHAPES[s.slug].c, [dx, dy] = NUDGE[s.slug] ?? [0, 0], lines = LABEL[s.slug] ?? [s.name];
              const size = SHAPES[s.slug].a > 7000 ? 11.5 : 9;
              return <text key={s.slug} className="map-label" fontSize={size} aria-hidden>{lines.map((t, i) => <tspan key={t} x={x + dx} y={y + dy + (i - (lines.length - 1) / 2) * size + 3}>{t}</tspan>)}</text>;
            })}
          </svg>
          {hov && hover && (
            <div className="pointer-events-none absolute z-10 w-max max-w-60 rounded border border-line bg-paper px-3 py-2 leading-tight shadow-lg" style={{ left: hover.x + 14, top: hover.y + 14 }}>
              <b>{hov.name}</b><span className="block text-sm text-muted">{detail(hov)}</span>
            </div>
          )}
        </div>
        <label className="mt-4 block lg:hidden">
          <span className="text-sm text-muted">Or pick from the list</span>
          <select value={picked ?? ""} onChange={(e) => e.target.value && pick(e.target.value)} className="mt-1 block w-full rounded border border-line bg-paper px-3 py-2.5">
            <option value="">Choose a state or union territory</option>
            {states.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
          </select>
        </label>
      </div>
      <div ref={panel} className="min-w-0 scroll-mt-32 lg:pt-12" aria-live="polite">
        {sel ? <Preview s={sel} close={() => setPicked(null)} /> : children}
      </div>
    </div>
  );
}

function Legend({ mode, states }: { mode: Mode; states: MapState[] }) {
  if (mode === "atlas") return <p className="mt-3 text-sm text-muted">Colours only separate neighbours, as in a school atlas. Click any state to begin.</p>;
  const rows: [string, string][] = mode === "power"
    ? (Object.keys(ALLIANCE_LABEL) as Alliance[]).map((a) => [ALLIANCE_VAR[a], `${ALLIANCE_LABEL[a]} (${states.filter((s) => s.alliance === a).length})`])
    : [...BIN_TEXT[mode].map((t, i): [string, string] => [`var(--s${i})`, t]), ["var(--central)", "no separate figure"]];
  return (
    <div className="mt-3 text-sm">
      <ul className="flex flex-wrap gap-x-5 gap-y-1">{rows.map(([c, t]) => <li key={t} className="flex items-center gap-2"><span className="size-3.5 rounded-sm" style={{ background: c }} />{t}</li>)}</ul>
      <p className="mt-1 text-muted">{mode === "power" ? "By the chief minister's alliance, December 2026." : mode === "hdi" ? "State HDI for 2023." : "Nominal state GDP in lakh crore rupees, 2025 table."}</p>
    </div>
  );
}

function Preview({ s, close }: { s: MapState; close: () => void }) {
  const rows: [string, string][] = [
    ["Capital", s.capital], ["People", `${people(s.pop)} (2011)`],
    s.cm ? ["Chief Minister", `${s.cm} (${s.cmParty})`] : [s.headTitle, s.head],
    ["HDI", s.hdi ? `${s.hdi.toFixed(3)}, rank ${s.hdiRank}` : "Not published separately"],
    ...(s.gsdp ? [["Economy", `${rupees(s.gsdp)}, rank ${s.gsdpRank}`] as [string, string]] : []),
    ["Known for", s.products.join(", ")], ["Famous people", s.people.join(", ")],
  ];
  return (
    <article className="rounded-lg border border-line bg-paper p-5">
      <div className="flex items-start justify-between gap-3">
        <div><h2 className="text-3xl leading-tight">{s.name}</h2>{s.native !== s.name && <p className="text-lg text-muted">{s.native}</p>}</div>
        <button type="button" onClick={close} aria-label="Close" className="grid size-9 shrink-0 place-items-center rounded text-2xl leading-none hover:bg-sea">×</button>
      </div>
      <p className="mt-2">{s.oneLiner}</p>
      <dl className="mt-4 divide-y divide-line border-y border-line">{rows.map(([k, v]) => <div key={k} className="grid grid-cols-[8.500rem_1fr] gap-3 py-2"><dt className="text-muted">{k}</dt><dd className="font-medium">{v}</dd></div>)}</dl>
      <p className="mt-4 text-sm text-muted">A panel might ask</p>
      <p className="font-medium">{s.question}</p>
      <Link href={`/state/${s.slug}`} className="mt-5 block rounded bg-stamp px-4 py-3 text-center font-bold text-stamp-ink hover:opacity-90">Open the full profile</Link>
    </article>
  );
}
