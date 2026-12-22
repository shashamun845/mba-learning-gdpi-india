import { XMLParser } from "fast-xml-parser";
import { unstable_cache } from "next/cache";

/**
 * Daily news: reads the public RSS feeds of large news organisations, groups
 * reports about the same story, and keeps the ten with the most weight.
 * Only the headline, link, source and time are used. No article text is stored.
 */
export interface Headline { title: string; url: string; source: string; published: string; alsoIn: string[] }
export interface NewsDigest { fetchedAt: string; items: Headline[]; sources: string[] }

const FEEDS = [
  { source: "The Hindu", host: "thehindu.com", url: "https://www.thehindu.com/news/national/feeder/default.rss" },
  { source: "The Hindu", host: "thehindu.com", url: "https://www.thehindu.com/business/Economy/feeder/default.rss" },
  { source: "The Indian Express", host: "indianexpress.com", url: "https://indianexpress.com/section/india/feed/" },
  { source: "The Times of India", host: "indiatimes.com", url: "https://timesofindia.indiatimes.com/rssfeeds/-2128936835.cms" },
  { source: "Hindustan Times", host: "hindustantimes.com", url: "https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml" },
  { source: "The Economic Times", host: "indiatimes.com", url: "https://economictimes.indiatimes.com/news/economy/rssfeeds/1373380680.cms" },
  { source: "BBC News", host: "bbc.com bbc.co.uk", url: "https://feeds.bbci.co.uk/news/world/asia/india/rss.xml" },
];

const HOUR = 3_600_000;
const LIMIT = 10;
const MAX_PER_SOURCE = 3;

// The panel is for national stories, so small or soft items are dropped.
const SOFT = /\b(horoscope|viral|watch|video|photos?|bigg boss|box office|actor|actress|bollywood|web series|wedding|recipe|quiz|live updates?|live:|weather today|gold (rate|price)|lottery|astrology|zodiac|netizens|instagram|reel|optical illusion|admit card|answer key|podcast|morning digest|top news|explained: how to)\b/i;
const HEAVY = /\b(parliament|lok sabha|rajya sabha|supreme court|high court|cabinet|prime minister|pm modi|president|constitution|delimitation|census|election|polls?|assembly|governor|chief minister|budget|rbi|repo|inflation|gdp|gst|exports?|tariffs?|trade (deal|pact|agreement)|fta|economy|rupee|sebi|isro|army|navy|border|china|pakistan|bangladesh|united states|us|eu|brics|g20|quad|cyclone|floods?|earthquake|landslide|explosion|crash|dead|killed|policy|bill|act|reform|ministry|climate|pollution|jobs|unemployment)\b/gi;
const STOP = new Set("a an and are as at be by for from has have in into is it its of on or over says said that the their this to was were will with after amid not new india indian why how what who more than up out".split(" "));

const parser = new XMLParser({ ignoreAttributes: true, processEntities: true, htmlEntities: true, isArray: (name) => name === "item" });

const words = (title: string) =>
  new Set(title.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w)));

function sameStory(a: Set<string>, b: Set<string>) {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared++;
  return shared >= 3 && shared / Math.min(a.size, b.size) >= 0.4;
}

type Raw = { title: string; url: string; source: string; time: number };

export function parseFeed(xml: string, source: string, host: string): Raw[] {
  const items: Record<string, unknown>[] = parser.parse(xml)?.rss?.channel?.item ?? [];
  return items.flatMap((it) => {
    const title = String(it.title ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
    const time = Date.parse(String(it.pubDate ?? ""));
    let link: URL;
    try { link = new URL(String(it.link ?? "").trim()); } catch { return []; }
    // Only ever link to the publisher's own site.
    if (link.protocol !== "https:" || !host.split(" ").some((h) => `.${link.hostname}`.endsWith(`.${h}`))) return [];
    if (title.length < 20 || Number.isNaN(time)) return [];
    link.search = "";
    return [{ title, url: link.href, source, time }];
  });
}

export function rank(raw: Raw[], now: number): Headline[] {
  const fresh = raw.filter((r) => now - r.time < 48 * HOUR && r.time - now < 2 * HOUR && !SOFT.test(r.title));
  const groups: { items: Raw[]; bags: Set<string>[] }[] = [];
  for (const r of fresh) {
    const bag = words(r.title);
    const g = groups.find((x) => x.bags.some((b) => sameStory(b, bag)));
    if (g) { g.items.push(r); g.bags.push(bag); } else groups.push({ items: [r], bags: [bag] });
  }
  const scored = groups.map((g) => {
    const lead = [...g.items].sort((a, b) => b.time - a.time)[0];
    const outlets = [...new Set(g.items.map((i) => i.source))];
    const heavy = new Set((lead.title.match(HEAVY) ?? []).map((w) => w.toLowerCase())).size;
    const ageDays = Math.max(0, now - lead.time) / (24 * HOUR);
    return { lead, outlets, heavy, score: outlets.length * 4 + Math.min(heavy, 3) * 2 - ageDays * 2 };
  }).filter((s) => s.heavy > 0 || s.outlets.length > 1).sort((a, b) => b.score - a.score);

  const used: Record<string, number> = {};
  const picked: Headline[] = [];
  for (const { lead, outlets } of scored) {
    if (picked.length === LIMIT) break;
    if ((used[lead.source] ?? 0) >= MAX_PER_SOURCE) continue;
    used[lead.source] = (used[lead.source] ?? 0) + 1;
    picked.push({ title: lead.title, url: lead.url, source: lead.source, published: new Date(lead.time).toISOString(), alsoIn: outlets.filter((o) => o !== lead.source) });
  }
  return picked;
}

async function build(): Promise<NewsDigest> {
  const settled = await Promise.allSettled(FEEDS.map(async (f) => {
    const res = await fetch(f.url, { cache: "no-store", signal: AbortSignal.timeout(12_000), headers: { "user-agent": "Mozilla/5.0 (compatible; MBALearningIndia/1.0; RSS reader)", accept: "application/rss+xml, application/xml, text/xml" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return parseFeed(await res.text(), f.source, f.host);
  }));
  settled.forEach((s, i) => { if (s.status === "rejected") console.warn(`[news] ${FEEDS[i].url}: ${s.reason}`); });
  const raw = settled.flatMap((s) => (s.status === "fulfilled" ? s.value : []));
  const items = rank(raw, Date.now());
  // Throwing keeps an empty list out of the cache, so the next visit tries again.
  if (items.length === 0) throw new Error("No headlines from any feed");
  return { fetchedAt: new Date().toISOString(), items, sources: [...new Set(raw.map((r) => r.source))] };
}

export const NEWS_TAG = "daily-news";
export const getNews = unstable_cache(build, ["daily-news-v1"], { revalidate: 86_400, tags: [NEWS_TAG] });
