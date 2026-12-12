import assert from "node:assert/strict";

const base = process.argv[2] ?? "http://127.0.0.1:3147";
const styles = ["ambient", "grid", "bands", "field"];
const report = [];
const portfolioBodies = [];
for (const style of styles) {
  const response = await fetch(`${base}/directions/${style}`);
  const html = await response.text();
  assert.equal(response.status, 200, style);
  assert(html.includes(`direction-preview direction-${style}`));
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  assert.equal((html.match(/class="direction-project"/g) ?? []).length, 6);
  assert.equal((html.match(/class="direction-year"/g) ?? []).length, 3);
  assert.equal((html.match(/class="direction-header"/g) ?? []).length, 1);
  assert(!html.includes('class="plain-header"'));
  assert(!html.includes('class="plain-footer"'));
  assert(html.includes('name="robots" content="noindex, nofollow"'));
  for (const title of [
    "Racetix",
    "beenvoice",
    "Application Hub",
    "Puter",
    "Manyangles",
    "hadlockCMS",
    "Honors thesis",
    "IEEE RO-MAN late-breaking report",
    "Formula One",
    "Boston University",
  ])
    assert(html.includes(title), `${style}: ${title}`);
  for (const target of ["work", "research", "about"])
    assert(html.includes(`id="${target}"`));
  for (const target of styles) assert(html.includes(`/directions/${target}`));
  portfolioBodies.push(
    html.slice(
      html.indexOf('<div class="direction-shell">'),
      html.indexOf("</footer>") + 9,
    ),
  );
  const images = (html.match(/<img\b/g) ?? []).length;
  assert.equal(images, 0);
  report.push({
    style,
    status: 200,
    projects: 6,
    publications: 3,
    images,
    noindex: true,
  });
}
assert.equal(
  new Set(portfolioBodies).size,
  1,
  "Background comparisons must keep identical content and layout markup",
);
for (const oldStyle of ["letter", "editorial", "index", "gallery"]) {
  const redirected = await fetch(`${base}/directions/${oldStyle}`);
  assert.equal(new URL(redirected.url).pathname, "/directions");
}
const overview = await fetch(`${base}/directions`);
assert.equal(overview.status, 200);
const html = await overview.text();
for (const style of styles) assert(html.includes(`/directions/${style}`));
assert.equal((await fetch(`${base}/directions/not-a-style`)).status, 404);
console.log(JSON.stringify(report, null, 2));
