import assert from "node:assert/strict";
import { test } from "node:test";
import { parseFeed, rank } from "../lib/news";

const NOW = Date.parse("2026-12-22T06:00:00Z");
const item = (title: string, link: string, hoursAgo = 2) => `<item><title><![CDATA[${title}]]></title><link>${link}</link><pubDate>${new Date(NOW - hoursAgo * 3_600_000).toUTCString()}</pubDate></item>`;
const feed = (...items: string[]) => `<?xml version="1.0"?><rss><channel>${items.join("")}</channel></rss>`;

test("keeps only https links on the publisher's own site", () => {
  const xml = feed(
    item("Parliament passes the budget after a long debate", "https://www.thehindu.com/a?utm=1"),
    item("Parliament passes the budget after a long debate", "https://thehindu.com.evil.com/a"),
    item("Parliament passes the budget after a long debate", "http://www.thehindu.com/a"),
    item("Parliament passes the budget after a long debate", "javascript:alert(1)"),
  );
  assert.deepEqual(parseFeed(xml, "The Hindu", "thehindu.com").map((r) => r.url), ["https://www.thehindu.com/a"]);
  assert.equal(parseFeed(feed(item("Supreme Court rules on federal powers", "https://www.bbc.co.uk/news/1")), "BBC News", "bbc.com bbc.co.uk").length, 1);
});

test("a feed with one item still parses", () => {
  assert.equal(parseFeed(feed(item("RBI holds the repo rate at its December meeting", "https://www.thehindu.com/b")), "The Hindu", "thehindu.com").length, 1);
});

test("puts a story covered by several papers first and drops soft or old items", () => {
  const raw = [
    ...parseFeed(feed(item("Actor shares wedding photos on Instagram", "https://www.thehindu.com/1"), item("RBI cuts repo rate by 25 basis points", "https://www.thehindu.com/2"), item("Cyclone hits coast, army deployed", "https://www.thehindu.com/3", 80)), "The Hindu", "thehindu.com"),
    ...parseFeed(feed(item("RBI cuts repo rate by 25 basis points to 5%", "https://indianexpress.com/2")), "The Indian Express", "indianexpress.com"),
    ...parseFeed(feed(item("Local club holds annual flower show in town", "https://www.bbc.com/9")), "BBC News", "bbc.com"),
  ];
  const out = rank(raw, NOW);
  assert.equal(out.length, 1);
  assert.equal(out[0].alsoIn.length, 1);
});

test("shows at most three stories per source", () => {
  const t = ["Parliament clears census bill", "Supreme Court stays mining order", "Cabinet approves railway corridor", "Election body names observers", "Inflation eases to two percent"];
  const raw = parseFeed(feed(...t.map((x, i) => item(`${x} today`, `https://www.thehindu.com/${i}`))), "The Hindu", "thehindu.com");
  assert.equal(rank(raw, NOW).length, 3);
});
