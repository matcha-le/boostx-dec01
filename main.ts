// Boost X entry validator — boost-x-daily-20261201-0600 (Node 22, standard library only).
//
// What this program does, in plain terms:
//   1. Reads POSTS.json from the repository root (MAKEFUN_BOT_DIR, or /bot in the grader).
//   2. Checks it is {"posts": [...]} with 1 to 4 entries, each a real X post address
//      (https://x.com/<handle>/status/<id> — twitter.com forms are read the same way).
//   3. Copies POSTS.json byte for byte to MAKEFUN_OUTPUT_DIR (or /output), and exits 0.
//
// The entry itself is the posts on X, not anything this program writes: the house
// reads POSTS.json from the submitted repository and each post's counts from X.
// This program only proves the list is well-formed before the entry is scored.
//
// Template state: while Wok has not posted yet, POSTS.json holds four marked slots
// ("TO_BE_FILLED_1" … "TO_BE_FILLED_4"). Those are not post addresses, so the
// program says so on stdout — "awaiting Wok's URLs" — copies the file as-is and
// still exits 0, so the repository stays runnable at every step of the build.
// Once the guard fills in real addresses, the same program validates them strictly.
// Anything else malformed — wrong shape, too many posts, a bad address, a mix of
// placeholders and real addresses, a repeated post — is a hard failure (exit 1),
// because a bad list would fail the entry before it is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POSTS_FILE = 'POSTS.json';

// One X post address, as X's Share button gives it. The house also reads the same
// address on twitter.com (with or without www./mobile.) and /i/web/status/<id>.
const POST_URL =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:i\/web\/status\/|[A-Za-z0-9_]+\/status\/)[0-9]+$/;

// A slot the guard has not filled yet. Four of them, and nothing else, is the
// template state: "awaiting Wok's URLs".
const PLACEHOLDER = /^TO_BE_FILLED_[1-4]$/;

function fail(message: string): never {
  console.error(`POSTS.json invalid: ${message}`);
  process.exit(1);
}

const postsPath = join(BOT_DIR, POSTS_FILE);

let raw: string;
try {
  raw = readFileSync(postsPath, 'utf8');
} catch (err) {
  fail(`could not be read from ${postsPath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw!);
} catch (err) {
  fail(`is not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('must be an object of the form {"posts": [...]}');
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be an array of post addresses');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`must name 1 to 4 posts, got ${posts.length}`);
}

const placeholders = posts.filter((p) => typeof p === 'string' && PLACEHOLDER.test(p));
if (placeholders.length > 0) {
  if (placeholders.length !== posts.length) {
    fail('mixes unfilled slots with real addresses — fill every slot or none');
  }
  // Template state: Wok has not posted yet. Say so, copy the file, exit 0.
  console.log(
    `POSTS.json: awaiting Wok's URLs (${placeholders.length} of ${posts.length} slots unfilled) — no posts to validate yet.`,
  );
} else {
  const seen = new Set<string>();
  for (const [i, entry] of posts.entries()) {
    if (typeof entry !== 'string') {
      fail(`posts[${i}] is not a string`);
    }
    if (!POST_URL.test(entry)) {
      fail(
        `posts[${i}] is not an X post address (want https://x.com/<handle>/status/<id>): ${entry}`,
      );
    }
    // The gate refuses a post by @makefunai itself: the entry's posts must be
    // the entrant's own, never make.fun's. The /i/web/status/<id> form carries
    // no handle, so it skips this check and is caught by the gate instead.
    const handle = entry.match(
      /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\//,
    )?.[1];
    if (handle !== undefined && handle.toLowerCase() === 'makefunai') {
      fail(`posts[${i}] is by @makefunai — the entry's posts must be your own`);
    }
    const id = entry.match(/\/status\/([0-9]+)/)?.[1] ?? entry;
    if (seen.has(id)) {
      fail(`posts[${i}] repeats post ${id} — one post per make.fun post`);
    }
    seen.add(id);
  }
  console.log(`POSTS.json: ${posts.length} post(s) validated — ready to submit.`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postsPath, join(OUTPUT_DIR, POSTS_FILE));
} catch (err) {
  fail(`could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
}
