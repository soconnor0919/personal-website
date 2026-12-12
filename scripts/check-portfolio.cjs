// Integrity and HTTP checks for the homepage; visual QA is a separate step.
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { createHash } = require("node:crypto");
const sharp = require("sharp");
const images = [
  ["/portfolio/current-2026-11/beenvoice-iphone-demo-nov08.png", 1206, 2622],
  ["/portfolio/racetix/iphone-gate-admit-nov08.png", 1320, 2868],
];
async function main() {
  for (const [path, width, height] of images) {
    const metadata = await sharp("public" + path).metadata();
    assert.equal(metadata.width, width, path);
    assert.equal(metadata.height, height, path);
  }
  const base = process.argv[2];
  if (base) {
    // Vercel appends a deployment ID to static image URLs.
    const hasMark = (html, name) =>
      (html.match(/<img\b[^>]*>/g) ?? []).some((image) => {
        const src = /\bsrc="([^"]+)"/.exec(image)?.[1];
        return (
          src &&
          new URL(src, base).pathname === `/portfolio/marks/${name}` &&
          image.includes('alt=""')
        );
      });
    const response = await fetch(base + "/");
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    assert(html.replaceAll("<!-- -->", "").includes("<h1>Hi, I’m <em>Sean"));
    assert(html.includes('aria-label="Sean O’Connor, home"'));
    assert(html.includes('aria-label="Next postcard"'));
    assert(html.includes('href="/travel#engr290"'));
    assert(html.includes('href="/experience#education"'));
    assert(html.includes('href="/experience#professional-experience">Kibu</a>'));
    const experience = await (await fetch(base + "/experience")).text();
    assert(hasMark(experience, "kibu.svg"));
    assert.match(
      experience,
      /id="professional-experience"[^]*?<h3>[^]*?Kibu<\/h3>[^]*?<h4>Software Engineer<\/h4>/,
    );
    const trips = await (await fetch(base + "/travel")).text();
    for (const id of [
      "engr290",
      "silverstone",
      "sca2024",
      "roman2024",
      "imola2024",
    ]) {
      assert(
        trips.includes(`id="${id}"`),
        `Missing postcard destination: ${id}`,
      );
    }
    assert(html.includes('href="/projects/racetix"'));
    assert(html.includes('href="/blog/design-system"'));
    assert(html.includes("<title>Sean O"));
    assert(html.includes('class="reading-main"'));
    const imagesOnHome = html.match(/<img\b[^>]*>/g) || [];
    const marks = [
      "racetix.svg",
      "beenvoice.svg",
      "puter.png",
      "hristudio.png",
    ];
    assert.equal(
      imagesOnHome.filter((image) => image.includes("%2Ftrips%2F")).length,
      3,
      "Homepage postcard stack",
    );
    for (const mark of marks) {
      assert(hasMark(html, mark), mark);
    }
    assert(experience.includes("%2Fheadshot.webp"));
    assert(html.includes('class="interlock"'));
    assert(html.includes('href="/interlock-icon.svg"'));
    assert(!html.includes("Application Hub"));
    assert(html.indexOf('id="work"') < html.indexOf('id="research"'));
    assert(!html.includes(".chatgpt.site"));
    for (const [path] of images) {
      assert(!html.includes(path), path);
      const asset = await fetch(base + path);
      assert.equal(asset.status, 200, path);
      const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
      assert.equal(
        hash(Buffer.from(await asset.arrayBuffer())),
        hash(readFileSync("public" + path)),
        path,
      );
    }
    for (const route of [
      "/projects",
      "/experience",
      "/publications",
      "/blog",
      "/articles",
      "/cv",
      "/travel",
      "/coffee",
      "/october",
      "/directions",
    ]) {
      const page = await fetch(base + route);
      assert.equal(page.status, 200, route);
      await page.body?.cancel();
    }
    const projects = await (await fetch(base + "/projects")).text();
    assert.equal(
      (projects.match(/class="(?:featured-project|project-row)"/g) || [])
        .length,
      18,
    );
    assert(projects.includes('id="application-hub" class="project-row"'));
    assert(projects.includes("application-hub-demo-nov08.png"));
    for (const [path] of images) {
      assert(projects.includes(`href="${path}"`), path);
    }
    for (const name of [
      "honors-thesis.pdf",
      "ROMAN25_0574_FI.pdf",
      "hristudio-lbr.pdf",
    ]) {
      const pdf = await fetch(base + "/api/publications/" + name);
      assert.equal(pdf.status, 200, name);
      assert(pdf.headers.get("content-type").includes("application/pdf"));
      assert.deepEqual(
        Buffer.from(await pdf.arrayBuffer()),
        readFileSync("public/publications/" + name),
        name,
      );
    }
    console.log(
      "Homepage, routes, demo image byte equality, project archive and publication PDFs pass at " +
        base,
    );
  }
  console.log("Both linked demo image dimensions match their source files.");
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
