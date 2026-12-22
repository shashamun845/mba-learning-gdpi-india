"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";

type Item = { slug: string; name: string; capital: string };

export function Header({ states }: { states: Item[] }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex max-w-[1560px] flex-wrap items-center gap-x-2 gap-y-1.5 px-4 py-2 sm:gap-x-6 sm:px-6 sm:py-2.5">
        <Link href="/" className="mr-auto leading-none">
          <span className="font-display text-xl sm:text-2xl">MBA Learning</span>
          <span className="ml-3 hidden text-sm text-muted md:inline">India for GD and PI</span>
        </Link>
        <nav aria-label="Main" className="flex items-center font-medium sm:gap-1">
          <Link className="rounded px-2 py-2 hover:bg-sea sm:px-3" href="/">Map</Link>
          <Link className="rounded px-2 py-2 hover:bg-sea sm:px-3" href="/india">India</Link>
          <a className="rounded px-2 py-2 hover:bg-sea sm:px-3 xl:hidden" href="#news">News</a>
          <ThemeButton />
        </nav>
        <Search states={states} />
      </div>
    </header>
  );
}

function ThemeButton() {
  const flip = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  };
  return (
    <button type="button" onClick={flip} aria-label="Switch between light and dark" className="grid size-10 place-items-center rounded hover:bg-sea">
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="12" cy="12" r="8.5" /><path d="M12 3.500a8.500 8.500 0 0 1 0 17z" fill="currentColor" /></svg>
    </button>
  );
}

function Search({ states }: { states: Item[] }) {
  const router = useRouter();
  const id = useId();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(0);
  const needle = q.trim().toLowerCase();
  const hits = needle ? states.filter((s) => `${s.name} ${s.capital} ${s.slug === "keralam" ? "kerala" : ""}`.toLowerCase().includes(needle)).slice(0, 7) : [];
  const go = (slug: string) => { setQ(""); setOpen(false); router.push(`/state/${slug}`); };
  return (
    <div className="relative w-full sm:w-64">
      <input
        type="search" role="combobox" aria-label="Find a state or capital" aria-expanded={open && hits.length > 0} aria-controls={id} aria-activedescendant={open && hits[at] ? `${id}-${at}` : undefined}
        placeholder="Find a state or capital" value={q} autoComplete="off"
        className="w-full rounded border border-line bg-sea px-3 py-1.5 placeholder:text-muted"
        onChange={(e) => { setQ(e.target.value); setOpen(true); setAt(0); }}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setAt((i) => Math.min(i + 1, hits.length - 1)); }
          if (e.key === "ArrowUp") { e.preventDefault(); setAt((i) => Math.max(i - 1, 0)); }
          if (e.key === "Enter" && hits[at]) go(hits[at].slug);
          if (e.key === "Escape") setOpen(false);
        }}
      />
      {open && needle && (
        <ul id={id} role="listbox" className="absolute inset-x-0 top-full z-50 mt-1 overflow-hidden rounded border border-line bg-paper shadow-lg">
          {hits.map((s, i) => (
            <li key={s.slug} id={`${id}-${i}`} role="option" aria-selected={i === at} onMouseDown={(e) => { e.preventDefault(); go(s.slug); }} onMouseEnter={() => setAt(i)} className={`cursor-pointer px-3 py-2 leading-tight ${i === at ? "bg-sea" : ""}`}>
              <span className="font-medium">{s.name}</span><span className="block text-sm text-muted">{s.capital}</span>
            </li>
          ))}
          {hits.length === 0 && <li className="px-3 py-2 text-muted">No state or capital matches that.</li>}
        </ul>
      )}
    </div>
  );
}
