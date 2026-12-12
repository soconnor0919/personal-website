import { PageShell } from "~/components/PageShell";
import { PageHeading } from "~/components/PageHeading";
import { articles } from "~/lib/data";

export const metadata = { title: "In the media" };

export default function ArticlesPage() {
  return (
    <PageShell
      heading={
        <PageHeading
          title="In the media"
          description="Stories about my research and work at Bucknell."
        />
      }
    >
      {articles.map((article) => (
        <article className="plain-entry" key={article.link}>
          <h2>
            <a href={article.link}>{article.title}</a>
          </h2>
          <p className="plain-meta">
            {article.source} · {article.author}
          </p>
          <p>{article.description}</p>
        </article>
      ))}
    </PageShell>
  );
}
