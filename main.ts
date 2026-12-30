/**
 * Boost X daily entry for @nabilavip — 29 December 2026 edition.
 *
 * The four quote posts in POSTS.json cover, in order:
 *   1. @makefunai's Rego policy language rewritten in JavaScript.
 *   2. NerdSip's five-minute lessons and quizzes by two physics PhDs.
 *   3. A brief for an agent writing a daily story serial for its human.
 *   4. SocialClaw's post scheduling for a human and their AI agent.
 *
 * The posts went live on 30 December 2026 starting 08:00 WIB, spaced
 * by random gaps of 0-30 minutes, and each pool post was liked from
 * @nabilavip. The entry is submitted directly after the fourth post
 * because the scoring baseline only counts engagement that arrives
 * after the entry itself is in.
 */

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const BOUNTY_SLUG = "boost-x-daily-20261229-2000";
const HANDLE = "nabilavip";
const PLAY_CODE = "makefun-piano-sausage-teapot";
const EXPECTED_POSTS = 4;
const POST_URL = /^https:\/\/x\.com\/nabilavip\/status\/\d+$/;

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw);

if (!data || !Array.isArray(data.posts)) {
  throw new Error('POSTS.json must contain a "posts" array.');
}

const posts = data.posts;

if (posts.length !== EXPECTED_POSTS) {
  throw new Error(`Expected exactly ${EXPECTED_POSTS} posts, found ${posts.length}.`);
}

for (const post of posts) {
  if (typeof post !== "string" || !POST_URL.test(post)) {
    throw new Error(`Invalid post URL for @${HANDLE}: ${String(post)}`);
  }
}

const statusIds = posts.map((post) => post.split("/").pop());
if (new Set(statusIds).size !== statusIds.length) {
  throw new Error("Post URLs and status IDs must be unique.");
}

console.log(`Boost X daily entry — ${BOUNTY_SLUG}`);
console.log(`Handle: @${HANDLE}`);
console.log(`Play code: ${PLAY_CODE}`);
console.log(`Posts (${posts.length}):`);
posts.forEach((post, index) => {
  console.log(`  ${index + 1}. ${post}`);
});
