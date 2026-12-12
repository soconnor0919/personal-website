import { readFile } from "node:fs/promises";
import path from "node:path";
import { PageShell } from "~/components/PageShell";
import { PageHeading } from "~/components/PageHeading";
import { PublicationRow } from "~/components/PublicationRow";
import { parseBibtex } from "~/lib/bibtex";

export const metadata = { title: "Publications" };
export default async function PublicationsPage() {
  const source = await readFile(
    path.join(process.cwd(), "public/publications.bib"),
    "utf8",
  );
  const publications = parseBibtex(source).sort((a, b) => b.year - a.year);
  const entries = source.split(/(?=@\w+\s*\{)/);
  return (
    <PageShell
      heading={
        <PageHeading
          title="Publications"
          description="Papers and presentations from my work in human–robot interaction."
        />
      }
      headingLinks={
        <div className="publication-intro">
          <p className="plain-meta">{publications.length} publications</p>
          <a href="/publications.bib" download>
            Download bibliography ↓
          </a>
        </div>
      }
    >
      <div className="publication-list">
        {publications.map((pub) => (
          <PublicationRow
            key={pub.citationKey}
            publication={pub}
            bibtex={entries.find((entry) =>
              entry.includes(`{${pub.citationKey},`),
            )}
          />
        ))}
      </div>
    </PageShell>
  );
}
