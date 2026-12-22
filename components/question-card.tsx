"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export interface Q { text: string; about: string; href: string }

export function QuestionCard({ questions }: { questions: Q[] }) {
  const [i, setI] = useState(0);
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (left === null || left === 0) return;
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  const q = questions[i];
  const next = () => { setLeft(null); setI((c) => (c + 1 + Math.floor(Math.random() * (questions.length - 1))) % questions.length); };
  return (
    <section aria-labelledby="practice" className="rounded-lg bg-ink p-6 text-paper sm:p-8">
      <h2 id="practice" className="text-2xl">Practise out loud</h2>
      <p aria-live="polite" className="mt-3 min-h-16 max-w-[34ch] text-2xl font-medium leading-snug">{q.text}</p>
      <p className="mt-2 opacity-80">Topic: <Link className="underline underline-offset-4" href={q.href}>{q.about}</Link></p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="button" onClick={next} className="rounded bg-paper px-4 py-2.5 font-bold text-ink">Another question</button>
        <button type="button" onClick={() => setLeft(left === null || left === 0 ? 90 : null)} className="rounded border border-current px-4 py-2.5 font-bold tabular-nums">
          {left === null ? "Start 90 seconds" : left === 0 ? "Time is up. Start again" : `Stop, ${left} seconds left`}
        </button>
      </div>
    </section>
  );
}
