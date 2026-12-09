// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261208-2000). Node 22, standard library only.
//
// The entry itself is the posts on X: up to 4 of our own posts, each quoting
// or directly replying to a different one of @makefunai's newest posts, all
// from one public account. This program's only job is to carry the list of
// those posts' addresses, POSTS.json, from the repository into the output
// directory, byte for byte, and exit 0. Nothing it writes is scored: the
// house reads POSTS.json from the submitted repository and the posts from X.
//
// The output directory is created if missing and files inside it are
// overwritten, but the directory itself is NEVER deleted: on the grader it
// is a mounted volume, and removing it fails the run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const SOURCE_PATH = join(BOT_DIR, "POSTS.json");
const DEST_PATH = join(OUTPUT_DIR, "POSTS.json");

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(SOURCE_PATH, "utf8");
} catch (err) {
  fail(`could not read ${SOURCE_PATH}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw!);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  fail('POSTS.json must be an object of the form {"posts": [...]}');
}

const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  fail(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
}

const seen = new Set<string>();
const address = /^https:\/\/(x\.com|twitter\.com|www\.x\.com|www\.twitter\.com|mobile\.twitter\.com)\/[^/]+\/status\/\d+$/;
for (const item of posts) {
  if (typeof item !== "string" || !address.test(item)) {
    fail(`not a post address: ${JSON.stringify(item)}`);
  }
  const id = item.split("/status/")[1];
  if (seen.has(id)) {
    fail(`post ${id} is named twice`);
  }
  seen.add(id);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(DEST_PATH, raw!);
