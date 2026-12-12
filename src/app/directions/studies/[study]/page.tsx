import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PortfolioHome from "~/components/PortfolioHome";
import { portfolioStudies } from "~/lib/portfolio-studies";
import "./studies.css";

type StudyPageProps = {
  params: Promise<{ study: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return portfolioStudies.map(({ id }) => ({ study: id }));
}

export async function generateMetadata({
  params,
}: StudyPageProps): Promise<Metadata> {
  const { study } = await params;
  const direction = portfolioStudies.find(({ id }) => id === study);
  return { title: `${direction?.name ?? "Visual study"} — Sean O’Connor` };
}

export default async function StudyPage({ params }: StudyPageProps) {
  const { study } = await params;
  const direction = portfolioStudies.find(({ id }) => id === study);
  if (!direction) notFound();

  return (
    <div className={`portfolio-study study-${direction.id}`}>
      <nav className="study-toolbar" aria-label="Compare layouts">
        <Link href="/directions" prefetch={false}>
          All studies
        </Link>
        <span>{direction.name}</span>
        <Link href="/" prefetch={false}>
          Current homepage
        </Link>
      </nav>
      <nav className="study-site-nav" aria-label="Portfolio">
        <Link href="/projects" prefetch={false}>
          Projects
        </Link>
        <Link href="/publications" prefetch={false}>
          Research
        </Link>
        <Link href="/blog" prefetch={false}>
          Writing
        </Link>
        <Link href="/cv" prefetch={false}>
          Résumé &amp; CV
        </Link>
      </nav>
      <article
        className={
          direction.id === "directory"
            ? "study-content directory-layout"
            : "study-content"
        }
      >
        <PortfolioHome portraitSizes="(max-width: 640px) 76px, 112px" />
      </article>
      <footer className="study-footer">
        <nav aria-label="Contact links">
          <a href="mailto:sean@soconnor.dev">Email</a>
          <a href="https://github.com/soconnor0919">GitHub</a>
        </nav>
      </footer>
    </div>
  );
}
