// Offline smoke checks for the text-first redesign. These do not replace tsc or Next's build.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
import { extname, join } from "node:path";
import { contact, experiences, projects } from "../src/lib/data";
import { parseBibtex } from "../src/lib/bibtex";

declare const Bun: {
  Transpiler: new (options: { loader: string }) => {
    transformSync(source: string): string;
  };
};

const files = [
  "src/app/page.tsx",
  "src/components/PortfolioHome.tsx",
  "src/app/projects/page.tsx",
  "src/app/articles/page.tsx",
  "src/app/blog/page.tsx",
  "src/app/cv/page.tsx",
  "src/app/travel/page.tsx",
  "src/app/layout.tsx",
  "src/components/Navigation.tsx",
  "src/components/Footer.tsx",
  "src/components/PageHeading.tsx",
  "src/components/SiteFrame.tsx",
  "src/components/Disclosure.tsx",
  "src/components/ProjectEntry.tsx",
  "src/components/PublicationRow.tsx",
  "src/components/PhotoGallery.tsx",
];
const transpiler = new Bun.Transpiler({ loader: "tsx" });
for (const file of files) {
  transpiler.transformSync(readFileSync(file, "utf8"));
}

const read = (file: string) => readFileSync(file, "utf8");
const home = read("src/app/page.tsx");
for (const file of [
  "src/app/page.tsx",
  "src/components/PortfolioHome.tsx",
  "src/components/Footer.tsx",
  "src/components/Navigation.tsx",
  "src/components/SiteFrame.tsx",
  "src/lib/site-navigation.ts",
]) {
  assert(
    !read(file).includes("/race-replay"),
    `Removed replay still referenced: ${file}`,
  );
}
assert(
  !existsSync("src/app/race-replay/page.tsx"),
  "Removed replay route must not be exposed",
);
assert(home.includes("<h1>") && home.includes("Sean"));
assert(home.includes("<Postcards"));
assert(home.includes("getBlogPosts()"));
assert(
  read("src/app/experience/page.tsx").includes('src="/headshot.webp"'),
  "Keep the portrait on Experience",
);
assert(!home.includes("portfolioDemos"), "Project demos belong on Projects");
assert(
  !home.includes("Application Hub"),
  "Application Hub belongs in the archive",
);
assert(!home.includes(".chatgpt.site"));
assert(home.includes("Formula One"));
for (const href of [
  "/projects",
  "/experience",
  "/publications",
  "/coffee",
  "/travel",
]) {
  assert(
    home.includes(`href="${href}"`) || home.includes(`href: "${href}"`),
    `Missing homepage link: ${href}`,
  );
}
for (const id of ["work", "research", "about"]) {
  assert(home.includes(`id="${id}"`), `Missing homepage section: ${id}`);
}
for (const pdf of [
  "honors-thesis.pdf",
  "ROMAN25_0574_FI.pdf",
  "hristudio-lbr.pdf",
]) {
  assert(
    read("public/publications.bib").includes(pdf),
    `Unknown publication: ${pdf}`,
  );
}
assert(!home.includes('"use client"'), "Home should remain server rendered");
assert(
  !home.includes("Preview"),
  "Home should not import animated product previews",
);
assert(
  read("src/components/Navigation.tsx").includes(
    'aria-controls="site-links"',
  ) && read("src/styles/postcards.css").includes("(scripting: enabled)"),
  "Only collapse the navigation on phones with scripting enabled",
);
assert(
  !read("src/app/projects/page.tsx").includes('"use client"'),
  "Project list should remain server rendered",
);
assert(
  read("src/components/Disclosure.tsx").includes("<details") &&
    read("src/components/ProjectEntry.tsx").includes("<Disclosure"),
  "Project details should use a native disclosure",
);
assert(
  read("src/app/travel/page.tsx").includes("images={trip.images}") &&
    read("src/components/PhotoGallery.tsx").includes("images.map"),
  "Travel photographs must remain available",
);
assert(read("src/app/cv/page.tsx").includes("/publications/resume.pdf"));
assert(read("src/app/cv/page.tsx").includes("/publications/cv.pdf"));
assert(
  read("src/app/layout.tsx").includes("next/font/google") &&
    !read("src/styles/postcards.css").includes("fonts.googleapis.com"),
  "Serve typography from the Next.js build",
);
assert(read("src/styles/reading.css").includes("prefers-color-scheme: dark"));
assert(read("src/styles/reading.css").includes(":focus-visible"));
assert(
  !read("src/app/blog/page.tsx").includes("writing-entry"),
  "Writing should not inherit the old featured-card styling",
);

const readingCardRule = /\.reading-main \.reading-card \{([^}]+)\}/.exec(
  read("src/styles/reading.css"),
)?.[1];
assert(
  readingCardRule?.includes("line-height: inherit;"),
  "Reading cards must inherit the body line-height, overriding shadcn text-sm",
);

// Guard the known stale prefixes without claiming to validate all prose tense.
for (const entry of experiences.filter(
  (item) => !item.period.includes("Present"),
)) {
  for (const description of entry.description) {
    assert(
      !/^(Developing|Participate|Contribute|Mentor|Hold|Manage)\b/.test(
        description,
      ),
      `Completed role should use past tense: ${entry.title}`,
    );
  }
}
const bibliography = read("public/publications.bib");
const thesis = parseBibtex(bibliography).find(
  (publication) => publication.citationKey === "OConnor2026Thesis",
);
assert.equal(thesis?.type, "thesis");
assert.equal(thesis?.notes, "Bachelor's Honors Thesis");
const thesisCitation = bibliography
  .split(/(?=@\w+\s*\{)/)
  .find((entry) => entry.includes("{OConnor2026Thesis,"));
assert(
  thesisCitation?.includes("type = {Bachelor's Honors Thesis}"),
  "Downloaded BibTeX must explicitly identify the bachelor's honors thesis",
);
for (const slug of ["design-system", "accessibility"]) {
  assert(
    read(`src/content/blog/${slug}.mdx`).includes("**Historical note:**"),
    `Earlier implementation article should be labeled historical: ${slug}`,
  );
}
const website = projects.find(
  (project) => project.title === "Personal Website",
);
assert(website?.longDescription?.includes("direct résumé and CV PDF links"));
assert(!website?.longDescription?.includes("PDF rendering"));

// Use SVG icons for UI cues, not emoji. Ordinary text arrows and copyright
// symbols remain text; their explicit emoji-presentation variants are rejected.
const emojiPresentation =
  /\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F|\p{Regional_Indicator}|[0-9#*]\uFE0F?\u20E3/u;
const textExtensions = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".md",
  ".mdx",
  ".css",
  ".json",
  ".svg",
  ".bib",
]);
function checkEmojiFreeSource(directory: string) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      checkEmojiFreeSource(path);
    } else if (textExtensions.has(extname(path)) && !path.endsWith(".min.js")) {
      assert(
        !emojiPresentation.test(read(path)),
        `Emoji found in authored source: ${path}`,
      );
    }
  }
}
checkEmojiFreeSource("src");
checkEmojiFreeSource("public");

const navigation = read("src/components/Navigation.tsx");
assert(navigation.includes('className="plain-brand"'));
assert(navigation.includes('aria-label="Sean O’Connor, home"'));
for (const route of ["/projects", "/publications", "/blog", "/cv"]) {
  assert(
    navigation.includes(`href: "${route}"`),
    `Missing header link: ${route}`,
  );
}
const footer = read("src/components/Footer.tsx");
assert(footer.includes('aria-label="Contact links"'));
for (const label of ["Personal Email", "GitHub", "LinkedIn"]) {
  const link = contact.find((item) => item.label === label);
  assert(
    link && footer.includes(`href="${link.href}"`),
    `Footer destination differs from site data: ${label}`,
  );
}
assert(footer.includes('className="plain-copyright"'));
assert(
  read("src/components/PageHeading.tsx").includes(
    'className="reading-page-heading"',
  ),
);
console.log(
  `${files.length} TSX files parse successfully; text-first content and accessibility smoke checks pass.`,
);
