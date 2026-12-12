import Link from "next/link";
import { PageShell } from "~/components/PageShell";
import { PageHeading } from "~/components/PageHeading";
import { DocumentReader } from "~/components/DocumentReader";
import "./document-reader.css";

export const metadata = { title: "Résumé & CV" };

export default function CVPage() {
  return (
    <PageShell
      heading={
        <PageHeading
          title="Résumé & CV"
          description="The résumé covers my engineering work. The academic CV goes into more detail on research, teaching, and publications."
        />
      }
    >
      <noscript>
        <p>
          Open the <a href="/publications/resume.pdf">résumé PDF</a> or the{" "}
          <a href="/publications/cv.pdf">academic CV PDF</a>.
        </p>
      </noscript>
      <DocumentReader />
      <p>
        You can also read my <Link href="/experience">experience</Link> and{" "}
        <Link href="/publications">publications</Link> as web pages.
      </p>
    </PageShell>
  );
}
