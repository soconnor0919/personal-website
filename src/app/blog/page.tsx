import { PageShell } from "~/components/PageShell";
import { PageHeading } from "~/components/PageHeading";
import Link from "next/link";
import { getBlogPosts } from "~/lib/posts";

export const metadata = {
  title: "Blog",
  description: "Thoughts, tutorials, and project deep-dives.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <PageShell
      heading={
        <PageHeading
          eyebrow={`The notebook / ${String(posts.length).padStart(2, "0")}`}
          title="Writing"
          description="Notes on building things, working through ideas, and learning in public."
        />
      }
    >
      <div className="record-section">
        {posts.map((post) => (
          <article key={post.slug} className="record-row">
            <div className="record-meta">
              <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            </div>
            <div className="record-body">
              <h2>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{post.summary}</p>
              <p className="record-kicker">{post.tags?.join(" · ")}</p>
              <Link className="plain-read-link" href={`/blog/${post.slug}`}>
                Read article <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
