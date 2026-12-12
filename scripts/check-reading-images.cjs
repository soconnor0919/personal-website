const assert = require("node:assert/strict");
const fs = require("node:fs");
const dimensions = require("../src/lib/image-dimensions.json");
const source = fs.readFileSync("src/lib/data.tsx", "utf8");
const paths = [...source.matchAll(/"(\/[^"\n]+\.(?:webp|png|jpg|svg))"/g)].map(
  (match) => match[1],
);
for (const path of paths) {
  assert(fs.existsSync("public" + path), path);
  assert(dimensions[path]?.width > 0 && dimensions[path]?.height > 0, path);
}
assert.equal(fs.existsSync("src/app/race-replay/page.tsx"), false);
console.log("Image sources and intrinsic dimensions verified:", paths.length);
