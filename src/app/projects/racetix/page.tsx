import { PageHeading } from "~/components/PageHeading";
import { PageShell } from "~/components/PageShell";
import { ReadingImage } from "~/components/ReadingImage";
import {
  portfolioDemos,
  racetixCaseStudyScreens,
  racetixTicketSelection,
} from "~/lib/data";
import "./case-study.css";

export const metadata = {
  title: "Racetix: From checkout to the gate",
  description:
    "Why I put Racetix checkout on sale before the scanners were ready, and what it took to get those tickets through the gate.",
};

export default function RacetixCaseStudy() {
  return (
    <PageShell
      as="article"
      className="racetix-case-study"
      heading={
        <PageHeading
          title="Racetix: From checkout to the gate"
          description="Riverhead Raceway had been cash only at the gate. For Monster Truck Night on July 11, 2026, we needed to sell tickets before anyone got to the track."
        />
      }
    >
      <p>
        We sold tickets for the first show through Shopify. At the gate, my
        phone camera was the scanner. Every scan went through the RaceHub
        website and waited on a database lookup. The way we grouped tickets
        meant more taps per scan. We had several generations of QR codes, some
        older barcodes, and tickets that people had resold. Most of the time, we
        wrote down the order number and checked it later.
      </p>
      <p>
        I wanted one system for checkout, discounts, and group tickets. I had
        four days and a $20 Codex subscription, so I built checkout first and
        put tickets on sale that weekend. The scanner apps still weren’t ready.
        People were already paying for tickets while I still had to prove we
        could admit them at the gate.
      </p>
      <p>
        We bought dedicated handheld scanners, and I built the scanner app in
        React Native. I could push a build to my iPhone and use it as an extra
        scanner when the line backed up. The handhelds worked at the gate, so
        staff could scan with a physical button.
      </p>
      <p>
        The app downloads the event’s tickets ahead of time so it can check
        codes on the device without a server request on every scan. It syncs
        admissions when it reconnects. That cuts server traffic and keeps the
        line moving, though two offline scanners can’t see each other’s
        admissions until they sync.
      </p>
      <p>
        The scanner was ready for the second show. I imported the old codes into
        Racetix so fans who had already bought tickets could still get in with
        the codes they had.
      </p>
      <section aria-labelledby="checkout">
        <h2 id="checkout">Buy a ticket</h2>
        <p>
          Fans pick tickets on the event page, pay online, and get a QR ticket
          they can add to Apple Wallet or Google Wallet. Below are the ticket
          page for the later Islip 300 and a sample ticket from the demo app.
        </p>
        <div className="plain-gallery">
          <ReadingImage {...racetixTicketSelection} gallery />
          <ReadingImage {...racetixCaseStudyScreens.ticket} gallery />
        </div>
      </section>
      <section aria-labelledby="gate">
        <h2 id="gate">Scan at the gate</h2>
        <p>
          I designed the handheld flow so someone new to the gate could press a
          button and know what to do next. Different sounds and full-screen
          colors signal the result: green to admit, yellow to check, red to
          stop. One successful scan admits one person and shows how many
          admissions are left. In this demo, one person gets in and two
          admissions remain on the ticket.
        </p>
        <div className="plain-gallery racetix-scans">
          <ReadingImage {...racetixCaseStudyScreens.scannerReady} />
          <ReadingImage
            src={portfolioDemos.racetix.src}
            alt={portfolioDemos.racetix.alt}
          />
        </div>
      </section>
      <p>
        <a href="/projects#racetix">Back to Projects</a>
      </p>
    </PageShell>
  );
}
