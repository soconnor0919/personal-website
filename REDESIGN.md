# Text-first redesign

This draft replaces the portfolio presentation with a narrow, readable column,
system-serif headings, and underlined muted-teal links on warm paper.
A matching dark palette, subtle rules, and system-sans body text keep it readable. It is inspired by the simplicity of
motherfuckingwebsite.com and thebestmotherfucking.website.

## Content

- Restores homepage research, education, and recognition from the existing
  content and the homepage before the personal-studio redesign.
- Retains current projects, research papers, role descriptions, writing, media
  coverage, trip descriptions, and photographs.
- Makes project details and travel photos native disclosures rather than animated
  cards. Keeps direct résumé and CV PDF links.
- Keeps the coffee map, October page, and other standalone experiments.
  The São Paulo replay page and navigation links were removed at Sean’s request;
  its underlying component/data and personal Formula One interests are retained.
  The coffee map has a compact home link sized to its existing viewport layout.
- Adds no dependencies, remote fonts, or new tracking.

The older homepage was inspected at the parent of b72108e. Current content comes
from src/lib/data.tsx and public/publications.bib. Their data is unchanged.

## Verification

Passed:

- `bun scripts/check-text-first.ts`: TSX syntax and targeted content/structure checks.
- Formatting of the changed files with locally available Prettier (without the
  unavailable Tailwind sorting plugin).
- CSS compilation using the local Tailwind 3.4.19 installation and locally
  available PostCSS dependencies.
- `git diff --check`.
- Isolated static rendering of the home, projects, media, trips, CV, experience,
  and publications components using locally installed React and small adapters
  for Next Link, Image, and pathname. This is not a production Next.js build.
- Visual inspection of the static homepage at desktop and 390px width, plus
  opening and closing a native project disclosure. Live routing, hydration,
  optimized images, and the standalone tools were not validated by this preview.
- Static review caught and fixed inherited Writing card styles, article-heading
  specificity, and shared-navigation dark-mode link colors.

Initial local limitations (subsequently resolved by remote preview checks):

- `bun install --frozen-lockfile`: registry.npmjs.org was denied by the execution
  environment's network policy.
- `bun install --offline --frozen-lockfile`: required package versions were missing
  from the local cache.
- `bun run typecheck`: cannot resolve the missing framework/dependency types.
- `bun run lint`: ESLint is not installed in this checkout.
- Production build and full application browser checks had not run locally.

## Coolify preview verification (2026-11-07)

- Locked dependency installation, Next.js production build, TypeScript checking,
  and generation of all 19 static pages passed on the isolated Coolify preview.
- Explicit `bun run typecheck` passed. Full `bun run lint` passed after adding the
  standalone smoke script to ESLint's default project and clarifying the project
  details condition. These fixes were tested in a disposable copy of the preview
  image with networking disabled.
- Actual browser checks passed for home, projects, experience, publications,
  writing, articles, CV, and travel: HTTP 200, correct single H1, no page errors,
  and no desktop horizontal overflow. All 18 projects render and details toggle.
- Home also passed overflow checks at 390px and 320px; dark-mode colors switch.
- The public preview returns `X-Robots-Tag: noindex, nofollow`. This setting belongs
  only to the Coolify preview application and is not a production source change.

Preview: https://personal-website-preview.coolify.soconnor.dev

The preview uses the separate `text-first-preview` Coolify environment and
`codex/text-first-redesign` Git branch. No merge or production deployment occurred.
Production remains on `main` at c6c326a9fae996944721294c38272f6257fbbdae.
The original personal-website checkout, including its uncommitted ASCII and
race-replay work, was left untouched.

## Light theme follow-up

The warm-paper/teal theme and replay removal passed a production Next.js build,
explicit typecheck, and full lint in a disposable copy of the existing preview
image with networking disabled. The generated route manifest excludes
`/race-replay`. The actual-source static adaptation passed desktop/mobile
light/dark overflow checks and native project-disclosure interaction; its
screenshots are not screenshots of a running Next.js application.

The warm-paper theme and replay removal were deployed through normal Git and
Coolify preview deployment at commit e91e0422be622d9fbbec2b0f1c58852faf0d5166.
Production and the original dirty checkout remain untouched.

## Responsive image follow-up

Project screenshots keep their complete, uncropped aspect ratios. Travel photos
use two columns above 600px and one column on smaller screens, with captions and
links to the original files. Native Next.js optimization and lazy loading were
already present and remain enabled; responsive size hints now match the reading
column and gallery. The media page contains no images.

The committed intrinsic-dimension manifest reserves the correct image proportions
before loading. After adding or replacing images referenced in src/lib/data.tsx,
run `bun run images:update`, then `bun run images:check`. The generator uses the
existing Sharp dependency, accounts for EXIF orientation, and fails without
writing the manifest if any image is missing or invalid. It never modifies originals.
Unknown image paths also produce an actionable component error.

The local source/manifest regression check passes for all 32 referenced images.
Full lint, typecheck, build, and live browser QA for this image follow-up remain
pending because this worktree lacks the installed framework dependencies.
No image-transfer savings have yet been measured on the updated preview.

## Simple component refinement (2026-11-08)

- Reuses the existing shadcn Card and Button primitives, styled with the warm
  paper/teal theme. No dependencies, web fonts, animations, or tracking added.
- Shows Racetix, beenvoice, and Application Hub as three selected projects, with
  their existing images visible and uncropped. The other 15 projects use compact
  rows, retaining all descriptions, technologies, links, details, and images.
- Adds reusable publication rows with a year column, resource links, bibliography
  downloads, and abstracts. Homepage project summaries link into the archive.
- Shares one native, keyboard-accessible disclosure for project details,
  abstracts, and photo galleries. Galleries show photo counts and preserve the
  existing responsive image sizing, captions, and original-file links.

Verification before preview deployment:

- Locked installation, full lint, explicit TypeScript check, and production
  Next.js build passed locally; all 18 static pages generated.
- Text-first smoke checks, all 32 source-image dimension checks, changed-file
  formatting, and `git diff --check` passed.
- Independent source review found no actionable bugs or content omissions.
- Local browser QA could not run: installed Chrome and Playwright headless
  browsers failed to initialize, and the computer-use browser inventory was empty.
  Responsive visual/interaction QA is pending verification on the live preview.

Only the existing isolated Coolify preview is a deployment target. Production
and the original dirty worktree remain untouched.

### Reading-card typography correction

Independent live desktop review confirmed the general layout, but found cramped
text in the expanded Application Hub description. The shadcn Card's `text-sm`
utility also supplies a 20px line-height; overriding only its font size left the
reading theme's 18px text too tight. Reading cards now inherit the body line-height
as well (1.65, approximately 29.7px at desktop size). A smoke regression check
protects this override. Mobile viewport testing remains unverified.

## Factual content maintenance (2026-11-08)

- Changes the remaining present-tense bullets for completed Bucknell roles to
  past tense, without changing their dates, responsibilities, or metrics.
- Adds an explicit `Bachelor's Honors Thesis` type to the downloadable BibTeX,
  preserving the existing thesis entry and displayed publication label.
- Marks the design-system and accessibility articles as descriptions of earlier
  site versions, retaining their original text and dates.
- Updates the Personal Website project description for the text-first site and
  direct résumé/CV links. All existing projects and interests remain available.
- Adds content regression checks for these corrections. Disputed performance
  metrics and confidential project details are not part of this update.

Verification: full lint, explicit TypeScript check, production build, text-first
smoke checks, all 32 image-dimension checks, changed TypeScript formatting, and
`git diff --check` pass. This content-only pass does not establish mobile visual
or interaction coverage; that remains a separate verification item.

## Emoji-free presentation (2026-11-08)

The authored source audit found no emoji-presentation characters. A smoke check
now rejects emoji presentation, flags, and keycap sequences in authored text/UI
source. Existing restrained Lucide project-link and disclosure icons remain,
with decorative SVGs hidden from assistive technology. Ordinary text arrows and
copyright symbols are retained as text, without emoji presentation selectors.

## Minimal header and footer (2026-11-08)

- Adds a name/home link and four visible destinations: Projects, Research,
  Writing, and Résumé & CV. Current pages retain their accessible active state.
- Places the existing email, GitHub, and LinkedIn destinations in a contact
  navigation landmark, beside a simple copyright line. The URLs match the
  existing homepage and contact records. No account details were inferred.
- Uses the reading column, wrapping links, visible keyboard focus, and the
  existing light/dark colors. No dropdown, new dependency, or emoji is added.
- Keeps the coffee map's compact header, with a decorative Lucide back arrow.
  Its full-height layout and the separate ASCII page keep their footer exemptions.

Verification: lint, TypeScript, production build, source smoke tests, all 32 image
checks, and independent source review pass. Native Firefox checks of the local
production build covered 320px and 390px responsive viewports, header/footer
wrapping, home navigation, current-page styling, keyboard focus/navigation,
browser-back behavior, and the coffee header. This is responsive emulation,
not physical-phone or mobile Safari testing; full-site mobile and dark-mode
interaction coverage remains outside this pass. The test window was closed.

## Editorial personality pass (2026-11-08)

The typography now does more of the work: a larger, lighter serif name and a
clear lead paragraph open the homepage. On desktop, italic section labels sit
in a narrow left column, with a consistent reading column alongside them.
Publication dates form a quiet year gutter; project summaries use two unboxed
columns only at 900px and above. Phones retain a single-column reading order.
Supporting page headings carry the same lighter serif treatment and a quiet rule.

All existing copy, projects, publication distinctions, destinations, and shadcn
components remain. Lucide arrows only clarify the project-summary links. No
emoji, new font, animation, imagery, dependency, or performance claim was added.
Explicit list roles preserve the unmarked lists for Safari/VoiceOver.

Verification covered the local production build in native Firefox: desktop and
320px/390px responsive viewports, publication wrapping, project columns/stacking,
project-anchor navigation, keyboard focus, browser Back, and the project-index
heading. Browser-generated viewport screenshots were saved. Lint, types, build,
source smoke checks, image manifest checks, and independent source review passed.
Physical mobile devices, Safari, and dark-mode interaction were not exercised.
Existing dark tokens are reused; this is not a new all-site accessibility audit.

## Four visual directions (2026-11-08)

The rejected paper/surround/shadow treatment was reverted, restoring the prior
clean homepage. Separate comparison pages now live under `/directions`:

- `/directions/letter`: narrow, serif, prose-led reading.
- `/directions/editorial`: oversized serif masthead and asymmetric ruled sections.
- `/directions/index`: compact sans-serif directory with desktop sidebar navigation.
- `/directions/gallery`: generous sans-serif layout with alternating, uncropped
  images from the existing portfolio.

All four share the existing biography, six selected projects, three publication
records, education, recognition, and personal interests. No facts, dependencies,
fonts, emojis, or confidential material were added. Each page has a visible style
switcher and a single main heading. These routes are noindex comparisons, not a
replacement homepage or an endorsed choice. Their CSS and header/footer exemptions
are scoped to these routes; the rest of the preview retains its clean design.

Verification: all four styles were viewed in native Firefox on desktop and at
320px, including the image-led work section, style navigation, visible keyboard
focus, and overview links. HTTP checks cover the overview, all four styles,
content parity, image counts, landmarks, noindex, and invalid-style 404. Source
smoke checks, image dimensions, lint, TypeScript, and production build pass.
Visual checks used the local development server. Physical phones, Safari,
print, and forced-colors rendering were not exercised in this comparison pass.

## Background-only comparisons (2026-11-08)

Replaces the typography/layout studies with the requested background comparison.
All four now share identical content, typography, spacing, and layout. Options
are ambient neutral light, a fine gray grid, full-width tonal bands, and one
large diagonal gray field. The overview shows visual swatches rather than only
text descriptions. Earlier comparison URLs redirect to the updated overview.
The main preview is unchanged. No paper frame, tinted background, or emoji is used.

Build, lint, types, content checks and independent source review pass. Native
Firefox checks confirmed the desktop overview, ambient lighting and band edges,
and all four backgrounds at 320px. Physical phones/Safari and forced-colors/print
remain untested visually. Decorative backgrounds do not receive pointer input.

## Approved portfolio study port (2026-11-08)

The homepage now uses the approved neutral-gray study: Geologica headings, “Hi,
I’m Sean.”, a real portrait, dated RO-MAN photo, native beenvoice demos, and the
November 8 Application Hub fictional-data demo. Existing biography, publications,
education, recognition, project records and destination links are retained. The
homepage remains a server component and uses existing shadcn buttons and Lucide
icons. Its stylesheet and frame class are isolated from the other routes,
including all `/directions` comparisons. There are no new dependencies, trackers,
emojis, decorative patterns, paper frames, page shadows, or private-Site links.

The native screenshots are explicitly labeled October 2026 fictional-data demos,
not current captures. Their original bytes are unchanged, and the full-size links
have real focusable boxes. See `VISUAL-PROVENANCE.md` for sources and capture limits.

Verification: full lint, explicit typecheck, production build (27 static pages),
text-first smoke checks, 32 existing image checks, six homepage image dimensions,
local production HTTP checks (homepage, all preserved main routes, project archive,
publication PDFs, source-image byte equality, Next image optimization), background
comparison checks, changed-file formatting and `git diff --check` pass. Independent
source review caught and corrected a dark-system-theme header inheritance issue.
Native responsive browser QA was deferred because Sean was actively using Firefox;
no visual pass is claimed for the Next port before the separate live-preview check.

## Broader work and final local checks (2026-11-09)

The homepage now also names a specific merged contribution to Forza Horizon 1:
ReImagined (1080-line ultrawide and resolution-display fixes), Chem-E-Car team
leadership and the team's 2024 regional result, and teaching and tutoring. The
Forza change is linked to its public pull request; the Bucknell details are
already documented in the site's experience and recognition records.

The final local version passed lint, TypeScript, the 27-page production build,
text-first smoke tests, all 32 existing image checks, the six homepage image
checks, and local production HTTP checks for routes, image bytes and optimization,
project archive, publications, and direction comparisons. Browser visual QA and
preview deployment remain pending: the Mac was locked, and the remote Git check
was blocked by the execution environment's network policy. No production change
was made.
