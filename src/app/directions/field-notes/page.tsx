import type { Metadata } from "next";
import Link from "next/link";
import PortfolioHome from "~/components/PortfolioHome";
import "./study.css";

export const metadata: Metadata = { title: "Field Notes — Sean O’Connor" };

export default function FieldNotesPage() {
  return (
    <div className="field-notes">
      <nav aria-label="Portfolio">
        <Link href="/" prefetch={false}>
          Current homepage
        </Link>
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
      <PortfolioHome portraitSizes="(max-width: 600px) 64px, (max-width: 920px) 16vw, 144px" />
      <footer>
        <a href="mailto:sean@soconnor.dev">Email</a>
        <a href="https://github.com/soconnor0919">GitHub</a>
        <Link href="/directions" prefetch={false}>
          Other studies
        </Link>
      </footer>
    </div>
  );
}
