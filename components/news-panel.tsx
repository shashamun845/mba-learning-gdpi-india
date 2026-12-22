"use client";
import { useEffect, useState } from "react";
import type { NewsDigest } from "@/lib/news";

const IST = "Asia/Kolkata";
const day = (iso: string) => new Date(iso).toLocaleString("en-IN", { timeZone: IST, day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

export function NewsPanel() {
  const [news, setNews] = useState<NewsDigest | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const stop = new AbortController();
    fetch("/api/news", { signal: stop.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(setNews)
      .catch(() => { if (!stop.signal.aborted) setFailed(true); });
    return () => stop.abort();
  }, [attempt]);

  return (
    <section className="rounded-lg border border-line bg-paper xl:sticky xl:top-20 xl:max-h-[calc(100vh-6rem)] xl:overflow-y-auto">
      <div className="border-b border-line px-5 pb-3 pt-4 xl:sticky xl:top-0 xl:bg-paper">
        <h2 className="text-2xl leading-tight">Today&apos;s big stories</h2>
        <p className="text-sm text-muted">{news ? `Updated ${day(news.fetchedAt)} IST. Refreshes once a day.` : "Refreshes once a day from major newspapers."}</p>
      </div>
      {news ? (
        <ol className="divide-y divide-line">
          {news.items.map((n) => (
            <li key={n.url}>
              <a href={n.url} target="_blank" rel="noopener noreferrer" className="block px-5 py-3 hover:bg-sea">
                <span className="block font-medium leading-snug">{n.title}</span>
                <span className="mt-1 block text-sm text-muted"><b className="text-stamp">{n.source}</b>, {day(n.published)}{n.alsoIn.length > 0 && <><br />Also in {n.alsoIn.join(", ")}</>}</span>
              </a>
            </li>
          ))}
        </ol>
      ) : failed ? (
        <div className="px-5 py-6">
          <p>The newspaper feeds did not answer.</p>
          <button type="button" onClick={() => { setFailed(false); setAttempt((a) => a + 1); }} className="mt-2 font-bold text-link underline underline-offset-4">Try again</button>
        </div>
      ) : (
        <div className="space-y-5 px-5 py-5" role="status" aria-label="Loading news">
          {[90, 75, 85, 70, 80].map((w) => <div key={w} className="space-y-2"><div className="h-4 rounded bg-sea" style={{ width: `${w}%` }} /><div className="h-3 w-1/3 rounded bg-sea" /></div>)}
        </div>
      )}
    </section>
  );
}
