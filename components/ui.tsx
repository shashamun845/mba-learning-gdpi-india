import type { Source } from "@/lib/types";

export function Section({ id, title, intro, sources, children }: { id: string; title: string; intro?: string; sources?: Source[]; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="border-t border-line py-9 first:border-0 first:pt-4">
      <h2 id={`${id}-h`} className="text-3xl leading-tight">{title}</h2>
      {intro && <p className="mt-1 max-w-[65ch] text-muted">{intro}</p>}
      <div className="mt-5">{children}</div>
      {sources && <Sources list={sources} />}
    </section>
  );
}
export function Sources({ list }: { list: Source[] }) {
  return <p className="mt-5 text-sm text-muted">Sources: {list.map((s, i) => <span key={s.url}>{i > 0 && "; "}<a className="underline underline-offset-2 hover:text-link" href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></span>)}</p>;
}
export function JumpNav({ items }: { items: [string, string][] }) {
  return (
    <nav aria-label="On this page" className="sticky top-[6.4rem] z-30 -mx-4 border-b border-line bg-sea px-4 sm:top-[3.6rem] sm:mx-0 sm:px-0">
      <ul className="no-bar flex gap-1 overflow-x-auto py-2">{items.map(([id, label]) => <li key={id}><a href={`#${id}`} className="block whitespace-nowrap rounded-full px-3 py-1 font-medium hover:bg-paper">{label}</a></li>)}</ul>
    </nav>
  );
}
export function List({ items }: { items: string[] }) {
  return <ul className="list-disc space-y-1.5 pl-5 marker:text-stamp">{items.map((t) => <li key={t}>{t}</li>)}</ul>;
}
export function Fact({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="min-w-0"><h3 className="mb-2 text-lg">{title}</h3>{children}</div>;
}
/** One-series horizontal bars. Values are printed, so the chart doubles as its own table. */
export function Bars({ rows, max, unit = "", digits = 1, color = "var(--india)" }: { rows: { name: string; value: number }[]; max?: number; unit?: string; digits?: number; color?: string }) {
  const top = max ?? Math.max(...rows.map((r) => r.value));
  return (
    <ul className="space-y-2.5">
      {rows.map((r) => (
        <li key={r.name} title={`${r.name}: ${unit}${r.value.toFixed(digits)}`} className="grid grid-cols-[minmax(7rem,11rem)_1fr] items-center gap-3 rounded hover:bg-sea">
          <span className="leading-tight">{r.name}</span>
          <span className="flex items-center gap-2"><span className="h-3.5 rounded-r" style={{ width: `${(r.value / top) * 78}%`, background: color }} /><span className="tabular-nums font-medium">{r.value.toFixed(digits)}</span></span>
        </li>
      ))}
    </ul>
  );
}
