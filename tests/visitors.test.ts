import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { countVisitor } from "../lib/visitors";

const realFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = realFetch; delete process.env.COUNTER_KEY; });
const answer = (body: unknown, status = 200) => {
  const urls: string[] = [];
  globalThis.fetch = (async (u: string) => { urls.push(u); return Response.json(body, { status }); }) as typeof fetch;
  return urls;
};

test("a new visitor adds one and a returning visitor only reads", async () => {
  process.env.COUNTER_KEY = "test-key";
  const urls = answer({ value: 7 });
  assert.equal(await countVisitor(true), 7);
  assert.equal(await countVisitor(false), 7);
  assert.match(urls[0], /\/hit\/.+\/test-key$/);
  assert.match(urls[1], /\/get\/.+\/test-key$/);
});

test("fails cleanly without a key, on an error status or on odd data", async () => {
  const urls = answer({ value: 1 });
  await assert.rejects(countVisitor(true));
  assert.equal(urls.length, 0);
  process.env.COUNTER_KEY = "test-key";
  answer({ error: "slow down" }, 429);
  await assert.rejects(countVisitor(true));
  answer({ value: "<b>9</b>" });
  await assert.rejects(countVisitor(true));
});
