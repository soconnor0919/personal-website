const fs = require("node:fs/promises");
const path = require("node:path");
const sharp = require("sharp");

async function main() {
  const root = path.resolve(__dirname, "..");
  const data = await fs.readFile(path.join(root, "src/lib/data.tsx"), "utf8");
  const sources = [
    ...new Set(
      [...data.matchAll(/"(\/[^"\n]+\.(?:webp|png|jpg|svg))"/g)].map(
        (match) => match[1],
      ),
    ),
  ];
  if (!sources.length)
    throw new Error("No image sources found in src/lib/data.tsx.");
  const dimensions = {};
  for (const source of sources) {
    const file = path.join(root, "public", source);
    let metadata;
    try {
      metadata = await sharp(file).metadata();
    } catch (error) {
      throw new Error(`Cannot read image ${source}: ${error.message}`);
    }
    // EXIF orientations 5–8 swap the displayed horizontal and vertical axes.
    const swap = metadata.orientation >= 5 && metadata.orientation <= 8;
    const width = swap ? metadata.height : metadata.width;
    const height = swap ? metadata.width : metadata.height;
    if (
      !Number.isInteger(width) ||
      !Number.isInteger(height) ||
      width <= 0 ||
      height <= 0
    ) {
      throw new Error(
        `Invalid intrinsic dimensions for ${source}: ${width}×${height}`,
      );
    }
    dimensions[source] = { width, height };
    console.log(
      source,
      `${width}×${height}`,
      `orientation=${metadata.orientation ?? "none"}`,
    );
  }
  // Only write after every input has passed validation. Originals are never changed.
  await fs.writeFile(
    path.join(root, "src/lib/image-dimensions.json"),
    JSON.stringify(dimensions, null, 2) + "\n",
  );
}

main().catch((error) => {
  console.error("Image manifest generation failed:", error.message);
  process.exitCode = 1;
});
