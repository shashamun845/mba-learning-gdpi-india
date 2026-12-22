import { getNews } from "@/lib/news";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return Response.json(await getNews(), { headers: { "cache-control": "public, s-maxage=900, stale-while-revalidate=3600" } });
  } catch (e) {
    console.error("[news]", e);
    return Response.json({ error: "News is not available right now." }, { status: 503, headers: { "cache-control": "no-store" } });
  }
}
