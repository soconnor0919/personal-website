import { notFound } from "next/navigation";
import { Badge } from "~/components/ui/badge";
import fs from "fs";
import path from "path";
import Link from "next/link";
import { PageShell } from "~/components/PageShell";

interface BlogPostMetadata {
  title: string;
  publishedAt: string;
  tags?: string[];
  summary?: string;
  image?: string;
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const contentDir = path.join(process.cwd(), "src/content/blog");
  const files = fs.readdirSync(contentDir);

  return files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => ({
      slug: file.replace(".mdx", ""),
    }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  try {
    const { metadata } = (await import(`~/content/blog/${slug}.mdx`)) as {
      metadata: BlogPostMetadata;
    };
    return metadata;
  } catch {
    return {
      title: "Post Not Found",
    };
  }
}

export default async function BlogPost({ params }: PageProps) {
  const { slug } = await params;
  let Post;
  let metadata;

  try {
    const content = (await import(`~/content/blog/${slug}.mdx`)) as {
      default: React.ComponentType;
      metadata: BlogPostMetadata;
    };
    Post = content.default;
    metadata = content.metadata;
  } catch {
    notFound();
  }

  return (
    <PageShell
      as="article"
      heading={
        <>
          <Link href="/blog" className="parent-page-link">
            ← All writing
          </Link>
          <header className="article-page-header">
            <p className="eyebrow">From the notebook</p>
            <h1>{metadata.title}</h1>
            {metadata.summary && (
              <p className="article-page-summary">{metadata.summary}</p>
            )}

            <div className="article-page-meta">
              <time dateTime={metadata.publishedAt}>
                {metadata.publishedAt}
              </time>
              {metadata.tags && (
                <div className="article-page-tags">
                  {metadata.tags.map((tag: string) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </header>
        </>
      }
    >
      <div className="article-page-body prose prose-zinc">
        <Post />
      </div>
      <Link href="/blog" className="article-page-return">
        ← More writing
      </Link>
    </PageShell>
  );
}
