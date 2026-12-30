// Boost X entry envelope, 29 December 2026 edition, @nabilavip.
//
// The four posts in POSTS.json quote four different @makefunai
// pool posts: the Rego-in-JavaScript desk round, NerdSip's
// five-minute lessons, the daily story-series brief, and
// SocialClaw. Each quoted pool post was liked from @nabilavip.
// Posts went live from 08:00 WIB on 30 December 2026 at random
// gaps of 0-30 minutes, and this entry is submitted right after
// the fourth because baseline scoring counts only engagement
// gained after entry; views break ties.
//
// The program validates POSTS.json: exactly four distinct
// @nabilavip status URLs in ascending posting order. It then
// copies the file byte for byte into the output directory.
// Node standard library only, no network and no clock, so
// reruns are deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ACCOUNT = "nabilavip";
const EDITION = "20261229";
const EXPECTED = 4;
const STATUS = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/([0-9]+)$/;

function fail(reason: string): never {
  throw new Error(`boost-x ${EDITION}: ${reason}`);
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");

let data: unknown;
try {
  data = JSON.parse(raw);
} catch {
  fail("POSTS.json is not valid JSON");
}
if (data === null || typeof data !== "object" || Array.isArray(data)) {
  fail("POSTS.json must hold one JSON object");
}
const list = (data as { posts?: unknown }).posts;
if (!Array.isArray(list)) fail('POSTS.json needs a "posts" array');
if (list.length !== EXPECTED) {
  fail(`expected exactly ${EXPECTED} posts, found ${list.length}`);
}

const seenIds = new Set<string>();
const urls: string[] = [];
let previous = 0n;
for (const item of list) {
  if (typeof item !== "string") fail("every post must be a string URL");
  const match = STATUS.exec(item);
  if (match === null) fail(`not a plain X status URL: ${item}`);
  const [, handle, digits] = match;
  if (handle.toLowerCase() !== ACCOUNT) {
    fail(`post belongs to @${handle}, this entry is @${ACCOUNT}`);
  }
  if (seenIds.has(digits)) fail(`status id ${digits} appears twice`);
  seenIds.add(digits);
  const id = BigInt(digits);
  if (id <= previous) fail("posts are not in posting order");
  previous = id;
  urls.push(item);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
console.log(`boost-x ${EDITION}: ${urls.length} posts handed in for @${ACCOUNT}`);
for (const url of urls) console.log(url);
