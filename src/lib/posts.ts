import fs from "fs";
import path from "path";

interface BlogPost {
  title: string;
  publishedAt: string;
  summary: string;
  tags?: string[];
  slug: string;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const contentDir = path.join(process.cwd(), "src/content/blog");
  const files = fs.readdirSync(contentDir);

  const posts = await Promise.all(
    files
      .filter((file) => file.endsWith(".mdx"))
      .map(async (file) => {
        const slug = file.replace(".mdx", "");
        // Dynamic import to get metadata
        const { metadata } = (await import(`~/content/blog/${file}`)) as {
          metadata: Omit<BlogPost, "slug">;
        };
        return {
          slug,
          ...metadata,
        };
      }),
  );

  return posts.sort((a, b) => {
    if (new Date(a.publishedAt) > new Date(b.publishedAt)) {
      return -1;
    }
    return 1;
  });
}
