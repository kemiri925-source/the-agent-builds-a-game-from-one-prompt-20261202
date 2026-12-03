// main.ts — make.fun bounty "The agent builds a game from one prompt"
// Round 20261202: the video shows the agent building "Snake Rush" — a
// snake eating dots, score and 3 lives — from a single prompt.
// Node 22, standard library only, no network. The program reads the
// POST.json at the repository root, makes sure it names exactly one
// public X post address, and copies it byte for byte to /output/POST.json.
import { copyFile, mkdir, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const X_POST = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[1-9]\d*$/;

function fail(message: string): never {
  throw new Error(`POST.json problem: ${message}`);
}

function readPostUrl(raw: string): string {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    fail("it is not valid JSON");
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail("it must be a JSON object with a url field");
  }
  const url = (parsed as { url?: unknown }).url;
  if (typeof url !== "string") {
    fail("its url field must be a string");
  }
  return url;
}

function checkUrl(url: string): void {
  if (!X_POST.test(url)) {
    fail(`not an X post address: ${url}`);
  }
  // The entry's post is Rachel's own video post from her public account,
  // never a quote of somebody else's post and never a @makefunai post.
  if (url.startsWith("https://x.com/makefunai/")) {
    fail("the url must not point at a @makefunai post");
  }
  if (/\/status\/0+$/.test(url)) {
    fail("the url is still the placeholder");
  }
}

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(here, "POST.json");
const target = join(outputDir, "POST.json");

const url = readPostUrl(await readFile(source, "utf8"));
checkUrl(url);
await mkdir(outputDir, { recursive: true });
await copyFile(source, target);
console.log(`Wrote ${target} for ${url}`);
