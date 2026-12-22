/**
 * Counts unique visitors with Abacus, a free counter service that needs no account.
 * Only our server talks to it, so it never sees anyone's IP address or browser.
 * COUNTER_KEY is any long random string. Without it the counter is off, which
 * keeps local and preview visits out of the total.
 */
const API = "https://abacus.jasoncameron.dev";
const NAMESPACE = "mba-learning-gdpi-india";

export async function countVisitor(isNew: boolean): Promise<number> {
  const key = process.env.COUNTER_KEY;
  if (!key) throw new Error("COUNTER_KEY is not set");
  const res = await fetch(`${API}/${isNew ? "hit" : "get"}/${NAMESPACE}/${key}`, {
    signal: AbortSignal.timeout(5_000),
    ...(isNew ? { cache: "no-store" as const } : { next: { revalidate: 60 } }),
  });
  if (!res.ok) throw new Error(`Counter answered ${res.status}`);
  const { value } = (await res.json()) as { value?: unknown };
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0) throw new Error("Counter sent an unexpected value");
  return value;
}
