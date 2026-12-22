import { revalidateTag } from "next/cache";
import { NEWS_TAG } from "@/lib/news";

export const dynamic = "force-dynamic";

/** Called once a day by Vercel Cron (see vercel.json). Vercel sends CRON_SECRET as a bearer token. */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) return new Response("Unauthorized", { status: 401 });
  revalidateTag(NEWS_TAG, { expire: 0 });
  return Response.json({ ok: true });
}
