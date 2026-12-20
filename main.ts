// Boost X daily, round opening 2026-12-20 (Asia/Shanghai).
// This entry is four X posts; the program's only job is to hand the
// grader the exact list committed in POSTS.json, unchanged, twice.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

// Read the committed list verbatim: reformatting it here would make
// the graded copy differ from what reviewers see in the repository.
const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const parsed: unknown = JSON.parse(raw);
const posts =
  typeof parsed === "object" && parsed !== null && "posts" in parsed
    ? (parsed as { posts: unknown }).posts
    : null;

// One to four status addresses, nothing else. A malformed list should
// fail loudly in this run instead of quietly scoring zero later.
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must name between 1 and 4 posts");
}
const seen = new Set<string>();
for (const post of posts) {
  if (
    typeof post !== "string" ||
    !/^https:\/\/(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(post)
  ) {
    throw new Error(`not an X status address: ${String(post)}`);
  }
  if (seen.has(post)) {
    throw new Error(`duplicate post address: ${post}`);
  }
  seen.add(post);
}

mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "POSTS.json");
writeFileSync(target, raw, "utf8");

// Determinism is the contract: both grader runs must produce the
// same bytes, so verify the copy before reporting success.
if (readFileSync(target, "utf8") !== raw) {
  throw new Error("written copy differs from POSTS.json");
}
console.log(`boost-x 2026-12-20: ${posts.length} post(s) -> ${target}`);
