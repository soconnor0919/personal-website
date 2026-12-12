# Portfolio visual provenance

## Demos on the Projects page

- `/portfolio/racetix/web-ticket-selection.webp` is a Chromium capture of
  the public Racetix ticket page for the 10th Annual Islip 300. The browser and
  system chrome are outside the capture.
- `/portfolio/current-2026-11/beenvoice-web-dashboard.webp` comes from the
  October 28 Beenvoice web QA capture at
  `apps/web/docs/ui-audit-2026-10-28/dashboard-dark-desktop.png`. It shows the
  Native Preview test workspace.
- The phone captures below are available under each project's “More about” section.

- `/portfolio/racetix/iphone-gate-admit-nov08.png` (1320 × 2868).
  Captured November 8, 2026 from Racetix Scanner 0.2.0 (6) on a dedicated iPhone
  16 Pro Max simulator running iOS 18.6. The local build used scanner source
  at `a7311f3c` and a localhost fixture for provisioning, the fictional event,
  and a signed demo ticket bundle. The scanner accepted the fictional credential
  through its scan-engine input. This PNG is a frame from the simulator recording
  of the Valid Ticket result with the status bar set to 09:41. The previous
  Ready capture is retained at its original URL.
- The previous `/portfolio/racetix/ipad-demo-ticket.png` is retained at its
  original URL. It is a crop of the August 9, 2026 iPad App Store capture
  committed in the Racetix repository at `3b9643d2`, with fictional demo data.
- `/portfolio/current-2026-11/beenvoice-iphone-demo-nov08.png` (1206 × 2622).
  Captured with `simctl io screenshot` from the local Beenvoice SwiftUI preview
  on the iOS 27.0 Beenvoice simulator. The installed executable matches the
  November 8 local build byte for byte. This was preview version 0.1.0 (1), built
  from a working tree at `a61bc5b` with uncommitted changes. The dashboard
  displays the native demo workspace and bundled fictional invoice totals. The
  simulator status bar was set to 9:41 for the capture and restored afterward.
## Application Hub project archive

- `/portfolio/current-2026-11/application-hub-demo-nov08.png` (1156 × 805).
  Captured in Chromium from the demo panel of the local Application Hub server
  at port 3210. The source checkout was at `1f202180ac1de58b5cf1e19858f531a97ce934c5`
  with no web source edits. The built-in demo shows six fictional opportunities
  and a sample conversation. The in-image fictional-data disclosure is visible.
  Browser and system chrome are outside the captured element.

The full-size links serve the checked-in images. Next.js optimizes inline derivatives.
The previously published October 25 Beenvoice captures and earlier Application Hub
images are retained at their original URLs for continuity. The October files
came from the isolated native 2.0 review workspace with fictional records.

## Existing photographs and typography

- `/headshot.webp` (1200 × 1200), Sean’s previously published portrait.
- `/trips/roman2024/IMG_3951.webp` (2560 × 1920), Sean presenting HRIStudio
  at IEEE RO-MAN in Pasadena in 2024.
- `/trips/engr290/P1013747.webp` (2048 × 1536), a photograph from Sean’s
  2024 study-abroad travels in Florence.
- `/portfolio/fonts/geologica.woff2`, the existing self-hosted Geologica
  typeface and license.

The Experience page displays the portrait. The Projects page leads with the web
images and keeps the phone captures in the project details. `bun scripts/check-portfolio.cjs [base-url]` verifies the
two demo dimensions and can check the live links, source bytes, and site routes.

## Personal homepage

The postcard stack uses Sean’s existing travel photos from Florence, Silverstone, Chicago, Pasadena, Imola and Paris in `public/trips/`. Each links to the corresponding trip. The postmark and underline are inline vector drawings. The Hadlock Technologies icon comes from the Ripple artwork in the Hadlock site’s brand kit. Next.js bundles Newsreader, DM Sans and Caveat at build time.

The Interlock monogram pairs the S and O from Newsreader Italic at weight 450, with a longer lower serif and cutouts where the letters cross. The header uses the small vector mark, and the browser and touch icons use a reversed version on navy. The [Newsreader outlines](https://github.com/productiontype/Newsreader) are by the Newsreader Project Authors.

## Experience

The Kibu icon is the [blue symbol](https://www.kibu.com/images/brand/kibu-symbol-blue.svg) from [Kibu’s brand kit](https://www.kibu.com/brand). The original SVG sits on a white tile in both themes.
