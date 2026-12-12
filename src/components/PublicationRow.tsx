import { Disclosure } from "~/components/Disclosure";
import { Button } from "~/components/ui/button";
import type { Publication } from "~/lib/bibtex";

export function PublicationRow({
  publication: pub,
  bibtex,
}: {
  publication: Publication;
  bibtex?: string;
}) {
  const links = [
    { href: pub.paperUrl, label: "Paper" },
    { href: pub.posterUrl, label: "Poster" },
    { href: pub.slidesUrl, label: "Slides" },
    { href: pub.doi ? `https://doi.org/${pub.doi}` : undefined, label: "DOI" },
  ].filter((link): link is { href: string; label: string } =>
    Boolean(link.href),
  );
  return (
    <article className="publication-row" id={pub.citationKey}>
      <div className="publication-meta">
        <time dateTime={String(pub.year)}>{pub.year}</time>
        <span className="capitalize">{pub.type}</span>
      </div>
      <div className="publication-body">
        <h2>{pub.title}</h2>
        <p className="publication-authors">{pub.authors.join(", ")}</p>
        <p className="plain-meta publication-venue">{pub.venue}</p>
        {pub.notes && <p className="plain-meta">{pub.notes}</p>}
        <div className="reading-actions" aria-label="Publication resources">
          {links.map(({ href, label }) => (
            <Button
              key={label}
              asChild
              variant="link"
              className="reading-action"
            >
              <a href={href}>{label}</a>
            </Button>
          ))}
          {bibtex && (
            <Button asChild variant="link" className="reading-action">
              <a
                href={
                  "data:text/plain;charset=utf-8," +
                  encodeURIComponent(bibtex.trim())
                }
                download={`${pub.citationKey}.bib`}
              >
                BibTeX ↓
              </a>
            </Button>
          )}
        </div>
        {pub.abstract && (
          <Disclosure title="Read abstract">
            <p>{pub.abstract}</p>
          </Disclosure>
        )}
      </div>
    </article>
  );
}
