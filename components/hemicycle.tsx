import { LOK_SABHA_2024 } from "@/data/national";

const COLOR = { NDA: "var(--nda)", INDIA: "var(--india)", Other: "var(--other)" };

/** One dot per seat. Seats are filled by angle, so each group forms a wedge. */
export function Hemicycle() {
  const total = LOK_SABHA_2024.reduce((n, g) => n + g.seats, 0);
  const radii = Array.from({ length: 12 }, (_, i) => 92 + i * 14);
  const sum = radii.reduce((a, b) => a + b, 0);
  const counts = radii.map((r) => Math.floor((total * r) / sum));
  for (let i = radii.length - 1, rest = total - counts.reduce((a, b) => a + b, 0); rest > 0; rest--, i--) counts[i]++;
  const dots = radii.flatMap((r, i) => Array.from({ length: counts[i] }, (_, j) => {
    const a = Math.PI - (j / (counts[i] - 1)) * Math.PI;
    return { a, x: +(260 + r * Math.cos(a)).toFixed(1), y: +(256 - r * Math.sin(a)).toFixed(1) };
  })).sort((p, q) => q.a - p.a);
  const groups = LOK_SABHA_2024.flatMap((g) => Array<keyof typeof COLOR>(g.seats).fill(g.group));
  return (
    <figure>
      <svg viewBox="0 0 520 268" className="mx-auto w-full max-w-xl" role="img" aria-label={LOK_SABHA_2024.map((g) => `${g.party} ${g.seats}`).join(", ")}>
        {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r="4.6" fill={COLOR[groups[i]]} />)}
        <text x="260" y="236" textAnchor="middle" fontSize="38" fontWeight="700" fill="var(--ink)">543</text>
        <text x="260" y="256" textAnchor="middle" fontSize="15" fill="var(--muted)">272 to win</text>
      </svg>
      <figcaption className="mt-3 grid gap-3 sm:grid-cols-3">
        {LOK_SABHA_2024.map((g) => <div key={g.party} className="border-t-4 pt-2" style={{ borderColor: COLOR[g.group] }}><b className="text-lg">{g.party}: {g.seats}</b><span className="block text-sm text-muted">{g.detail}</span></div>)}
      </figcaption>
    </figure>
  );
}
