"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { BeenvoicePreview } from "~/components/BeenvoicePreview";
import { ManyanglesPreview } from "~/components/ManyanglesPreview";
import { ApplicationHubPreview } from "~/components/ApplicationHubPreview";
import { PuterPreview } from "~/components/PuterPreview";
import { ProjectBrand } from "~/components/ProjectBrand";
import { JusticeParagraph } from "~/components/JusticeParagraph";
import type { Project } from "~/lib/data";

const productNames = new Set([
  "Racetix", "beenvoice", "Application Hub", "Puter", "Manyangles", "hadlockCMS",
  "Real-time Racing Statistics Platform",
]);

function ProjectCard({
  project,
  index,
  compact = false,
}: {
  project: Project;
  index: number;
  compact?: boolean;
}) {
  return (
    <article
      className={`archive-card ${compact ? "archive-card--compact" : "archive-card--featured"}`}
      id={project.id}
    >
      <div className={`archive-image ${project.title === "Racetix" ? "archive-image--photo" : ""} ${!project.image ? "archive-image--fallback" : ""}`}>
        {project.image ? (
          project.title === "Application Hub" ? (
            <ApplicationHubPreview />
          ) : project.title === "beenvoice" ? (
            <BeenvoicePreview priority={index < 2} />
          ) : project.title === "Puter" ? (
            <PuterPreview interactive={!compact} priority={index < 2} />
          ) : project.title === "Manyangles" ? (
            <ManyanglesPreview />
          ) : (
            <Image
              src={project.image}
              alt={project.imageAlt ?? project.title}
              fill
              sizes={compact ? "(max-width: 700px) 100vw, 240px" : "(max-width: 700px) 100vw, 50vw"}
              priority={index < 2}
            />
          )
        ) : (
          <span aria-hidden="true">{project.title}</span>
        )}
      </div>
      <div className="archive-body">
        <div className="archive-card-heading">
          <h2><ProjectBrand name={project.title} /></h2>
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <p>{project.description}</p>
        <div className="project-tags" aria-label="Technologies">
          {project.tags.slice(0, compact ? 3 : 4).map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <div className="archive-links">
          {project.websiteLink && (
            <a className="text-link" href={project.websiteLink}>
              Visit site <ArrowUpRight size={16} />
            </a>
          )}
          {project.gitLink && (
            <a className="text-link" href={project.gitLink}>
              View code <ArrowUpRight size={16} />
            </a>
          )}
          {project.link && (
            <Link className="text-link" href={project.link}>
              Read more <ArrowUpRight size={16} />
            </Link>
          )}
          {project.slidesUrl && (
            <a className="text-link" href={project.slidesUrl}>
              View slides <ArrowUpRight size={16} />
            </a>
          )}
        </div>
        {project.longDescription && (
          <details className="project-detail">
            <summary>Project details</summary>
            <JusticeParagraph text={project.longDescription} />
          </details>
        )}
      </div>
    </article>
  );
}

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const filtered = projects.filter(
    (project) =>
      (filter === "All" ||
        (filter === "Products" ? productNames.has(project.title) : !productNames.has(project.title))) &&
      `${project.title} ${project.description} ${project.tags.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const showSpotlights = filter === "All" && query.trim() === "";
  const spotlights = showSpotlights ? filtered.slice(0, 4) : [];
  const remaining = showSpotlights ? filtered.slice(4) : filtered;

  return (
    <div className="portfolio-explorer">
      <div className="project-tools">
        <label>
          <span className="sr-only">Find a project</span>
          <Search aria-hidden="true" size={18} />
          <input
            type="search"
            placeholder="Search by name or technology"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <div className="project-filters" aria-label="Filter projects">
          {["All", "Products", "Research & experiments"].map((label) => (
            <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>
              {label}
            </button>
          ))}
        </div>
        <p aria-live="polite">{filtered.length} {filtered.length === 1 ? "project" : "projects"}</p>
      </div>
      {filtered.length === 0 && (
        <div className="project-empty">
          <p>No projects match that search.</p>
          <button onClick={() => { setQuery(""); setFilter("All"); }}>Show all projects</button>
        </div>
      )}
      {spotlights.length > 0 && (
        <section className="portfolio-spotlights" aria-labelledby="spotlights-title">
          <div className="portfolio-section-heading">
            <span>01 / Selected work</span>
            <h2 id="spotlights-title">A few things in use.</h2>
          </div>
          <div className="portfolio-feature-grid">
            {spotlights.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
          </div>
        </section>
      )}
      {remaining.length > 0 && (
        <section className="portfolio-more" aria-labelledby="more-work-title">
          <div className="portfolio-section-heading">
            <span>{showSpotlights ? "02 / The rest" : "The archive"}</span>
            <h2 id="more-work-title">{showSpotlights ? "More work & experiments." : "Projects."}</h2>
          </div>
          <div className="portfolio-more-list">
            {remaining.map((project, index) => <ProjectCard key={project.title} project={project} index={index + spotlights.length} compact />)}
          </div>
        </section>
      )}
    </div>
  );
}
