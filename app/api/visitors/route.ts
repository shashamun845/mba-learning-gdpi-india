import { cookies } from "next/headers";
import { countVisitor } from "@/lib/visitors";

const COOKIE = "counted";
const LONGEST_COOKIE = 60 * 60 * 24 * 400; // browsers cap cookies at 400 days

/** Adds one the first time a browser visits, then only reads the total. */
export async function POST() {
  const jar = await cookies();
  const isNew = !jar.has(COOKIE);
  try {
    const count = await countVisitor(isNew);
    // Set only after a successful count, so a failed attempt is retried next visit.
    if (isNew) jar.set(COOKIE, "1", { maxAge: LONGEST_COOKIE, httpOnly: true, secure: true, sameSite: "lax", path: "/" });
    return Response.json({ count }, { headers: { "cache-control": "no-store" } });
  } catch (e) {
    console.warn("[visitors]", e instanceof Error ? e.message : e);
    return Response.json({ error: "The visitor count is not available right now." }, { status: 503, headers: { "cache-control": "no-store" } });
  }
}
