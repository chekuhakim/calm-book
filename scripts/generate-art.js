#!/usr/bin/env node
"use strict";

/**
 * Generate picture-book art via OpenRouter's image API.
 *
 * FLUX.1 Schnell is no longer listed on OpenRouter. The closest
 * Schnell-class model (fastest / cheapest Flux) is:
 *   black-forest-labs/flux.2-klein-4b
 *
 * Override with OPENROUTER_IMAGE_MODEL if needed.
 *
 *   node scripts/generate-art.js scripts/jobs/hungry-snake.json
 *   node scripts/generate-art.js scripts/jobs/hungry-snake.json --force
 *
 * Key: OPENROUTER_API_KEY, or a file named "openrouter key" / "openrouter-key"
 * in the project root. The key is never printed.
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const ART_DIR = path.join(ROOT, "art");
const API = "https://openrouter.ai/api/v1/images";
const MODEL = process.env.OPENROUTER_IMAGE_MODEL || "black-forest-labs/flux.2-klein-4b";

function loadKey() {
  if (process.env.OPENROUTER_API_KEY) return process.env.OPENROUTER_API_KEY.trim();
  const names = ["openrouter key", "openrouter-key"];
  for (const name of names) {
    const p = path.join(ROOT, name);
    if (fs.existsSync(p)) return fs.readFileSync(p, "utf8").replace(/\r?\n/g, "").trim();
  }
  return "";
}

function parseArgs(argv) {
  const force = argv.includes("--force");
  const files = argv.filter((a) => a !== "--force" && !a.startsWith("-"));
  return { force, jobsPath: files[0] };
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function generateOne(job, key, style) {
  const prompt = [style, job.prompt].filter(Boolean).join(" ");
  const body = {
    model: MODEL,
    prompt,
    n: 1,
    aspect_ratio: job.aspect_ratio || "16:9",
    output_format: job.output_format || "jpeg"
  };
  let attempt = 0;
  while (true) {
    const res = await fetch(API, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://calm-book.netlify.app",
        "X-Title": "Calm Book"
      },
      body: JSON.stringify(body)
    });
    const raw = await res.text();
    if (res.ok) {
      const data = JSON.parse(raw);
      const item = (data.data && data.data[0]) || {};
      if (item.b64_json) return Buffer.from(item.b64_json, "base64");
      if (item.url) {
        const img = await fetch(item.url);
        if (!img.ok) throw new Error("image url " + img.status);
        return Buffer.from(await img.arrayBuffer());
      }
      throw new Error("no image in response keys: " + Object.keys(item).join(","));
    }
    attempt += 1;
    if (attempt >= 5) throw new Error("OpenRouter " + res.status + " " + raw.slice(0, 300));
    const wait = res.status === 429 ? 4000 * attempt : 2000 * attempt;
    console.warn("retry " + attempt + " for " + job.file + " (" + res.status + ")");
    await sleep(wait);
  }
}

async function main() {
  const { force, jobsPath } = parseArgs(process.argv.slice(2));
  if (!jobsPath) {
    console.error("Usage: node scripts/generate-art.js <jobs.json> [--force]");
    process.exit(1);
  }
  const key = loadKey();
  if (!key) {
    console.error("Set OPENROUTER_API_KEY or add an 'openrouter key' file");
    process.exit(1);
  }
  const spec = JSON.parse(fs.readFileSync(path.resolve(jobsPath), "utf8"));
  const jobs = spec.jobs || [];
  const style = spec.style || "";
  fs.mkdirSync(ART_DIR, { recursive: true });

  console.log("model " + MODEL + " jobs " + jobs.length + (force ? " (force)" : ""));

  const pending = [];
  let skipped = 0;
  jobs.forEach((job) => {
    const dest = path.join(ART_DIR, job.file);
    if (!force && fs.existsSync(dest) && fs.statSync(dest).size > 2000) {
      skipped += 1;
      return;
    }
    pending.push(job);
  });

  const limit = Math.min(3, pending.length || 1);
  let cursor = 0;
  let made = 0;
  async function worker() {
    while (cursor < pending.length) {
      const job = pending[cursor];
      cursor += 1;
      process.stdout.write("[" + cursor + "/" + pending.length + "] " + job.file + "\n");
      const buf = await generateOne(job, key, style);
      fs.writeFileSync(path.join(ART_DIR, job.file), buf);
      made += 1;
    }
  }
  const workers = [];
  for (let i = 0; i < Math.min(limit, pending.length); i++) workers.push(worker());
  await Promise.all(workers);
  console.log("generated " + made + " skipped " + skipped);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
