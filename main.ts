// Boost X entry program for the make.fun bounty of 13 December 2026.
//
// The real entry is the list of X post addresses in POSTS.json next to
// this file; the house reads that list from the repository itself.
// This program only has to run cleanly twice and hand the same bytes
// to the output folder each time, so it validates the list's shape
// and then copies it across unchanged in meaning.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

// Where the repository files live when the grader runs us, and where
// our output belongs. Both fall back to sensible local defaults so
// the same command works on a laptop checkout.
const botDir = resolve(process.env.MAKEFUN_BOT_DIR ?? here);
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out"));

function fail(reason: string): never {
  console.error(`POSTS.json: ${reason}`);
  process.exit(1);
}

const sourcePath = join(botDir, "POSTS.json");
let raw: string;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch {
  fail(`cannot read ${sourcePath}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  fail("file is not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail('expected an object shaped like {"posts": [...]}');
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be an array of X post addresses');
}
if (posts.length > 4) {
  fail(`at most 4 posts may be listed, found ${posts.length}`);
}

// Each entry must look like an X post address: an x.com or
// twitter.com host (www. or mobile. allowed) followed by either
// /<handle>/status/<digits> or /i/web/status/<digits>. A query
// string or fragment after the id is fine and ignored here.
const postAddress =
  /^https?:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:[A-Za-z0-9_]{1,15}|i\/web)\/status\/\d+(?:[?#].*)?$/;

for (const [index, entry] of posts.entries()) {
  if (typeof entry !== "string" || entry.trim() === "") {
    fail(`posts[${index}] must be a non-empty string address`);
  }
  if (!postAddress.test(entry.trim())) {
    fail(`posts[${index}] is not an X post address: ${entry}`);
  }
}

// Normalise whitespace so the bytes we emit depend only on the
// addresses themselves: no timestamps, no randomness, nothing that
// could make the second run differ from the first.
const cleaned = posts.map((entry) => (entry as string).trim());

// Write the normalised list out. The output folder may be a mounted
// volume, so it is only ever created when missing, never removed.
mkdirSync(outputDir, { recursive: true });
const bytes = JSON.stringify({ posts: cleaned }) + "\n";
writeFileSync(join(outputDir, "POSTS.json"), bytes);
writeFileSync(join(outputDir, "posts.json"), bytes);
