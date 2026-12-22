"use client";
import { useEffect, useState } from "react";

let request: Promise<number> | null = null;
/** One request per page load, even if React mounts the component twice. */
const load = () => (request ??= fetch("/api/visitors", { method: "POST" }).then(async (r) => {
  if (!r.ok) throw new Error(String(r.status));
  return ((await r.json()) as { count: number }).count;
}));

export function VisitorCount() {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => { load().then(setCount, () => {}); }, []);
  if (count === null) return null;
  return <p><b className="tabular-nums">{count.toLocaleString("en-IN")}</b> unique {count === 1 ? "visitor" : "visitors"} so far</p>;
}
