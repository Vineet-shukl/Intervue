import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const html = readFileSync("dist/index.html", "utf8");
const existingUrl = "https://intervue-grow.vercel.app/";
assert.match(html, /<title>InterVue — AI Interview Practice<\/title>/);
assert.ok(html.includes('rel="canonical" href="' + existingUrl + '"'));
assert.ok(html.includes(existingUrl + "intervue-share.png"));
assert.ok(!/storage\.googleapis\.com\/gpt-engineer-file-uploads|SCRIPT CODERS|@Lovable/.test(html));
assert.ok(existsSync("dist/intervue-mark.svg"));
for (const [file, [width, height]] of Object.entries({
  "dist/intervue-share.png": [1200, 630],
  "dist/intervue-icon.png": [180, 180],
})) {
  const bytes = readFileSync(file);
  assert.equal(bytes.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
  assert.equal(bytes.readUInt32BE(16), width);
  assert.equal(bytes.readUInt32BE(20), height);
}
const rewrites = JSON.parse(readFileSync("vercel.json", "utf8")).rewrites;
assert.ok(rewrites.some((entry) => entry.source === "/(.*)" && entry.destination === "/"));
console.log("Built InterVue metadata, local social/favicon assets and SPA route rewrite verified.");
