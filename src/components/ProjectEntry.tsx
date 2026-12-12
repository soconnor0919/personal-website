import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Disclosure } from "~/components/Disclosure";
import { BrandMark } from "~/components/BrandMark";
import { ReadingImage } from "~/components/ReadingImage";
import type { Project } from "~/lib/data";

export function projectId(project: Project) {
  return (
    project.id ??
    project.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/-$/, "")
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { href: project.websiteLink, label: "Website" },
    { href: project.gitLink, label: "Source code" },
    { href: project.link, label: "Read more" },
    { href: project.slidesUrl, label: "Slides" },
  ].filter((link): link is { href: string; label: string } =>
    Boolean(link.href),
  );
  if (links.length === 0) return null;
  return (
    <div className="reading-actions" aria-label={`${project.title} links`}>
      {links.map(({ href, label }) => (
        <Button key={label} asChild variant="link" className="reading-action">
          <a href={href}>
            {label}
            {href.startsWith("https://") && (
              <ArrowUpRight size={14} aria-hidden="true" />
            )}
          </a>
        </Button>
      ))}
    </div>
  );
}

const archiveImages = new Set([
  "application-hub",
  "manyangles",
  "personal-website",
]);

export function ProjectEntry({ project }: { project: Project }) {
  const id = projectId(project);
  const image = project.image
    ? { src: project.image, alt: project.imageAlt ?? project.title }
    : undefined;
  const mobileDemo = project.demoImage;
  const preview = archiveImages.has(id) ? undefined : (image ?? mobileDemo);

  return (
    <article id={id} className="project-row">
      {preview && (
        <ReadingImage src={preview.src} alt={preview.alt} projectPreview />
      )}
      <h3 className="project-title">
        <BrandMark brand={id} />
        {project.title}
      </h3>
      <p>{project.description}</p>
      {project.caseStudyLink && (
        <p>
          <Link href={project.caseStudyLink}>
            Read the {project.title} case study
          </Link>
        </p>
      )}
      <Disclosure title={`More about ${project.title}`}>
        {project.longDescription && <p>{project.longDescription}</p>}
        <p className="plain-meta project-technologies">
          {project.tags.join(" · ")}
        </p>
        <ProjectLinks project={project} />
        {mobileDemo && mobileDemo.src !== preview?.src && (
          <ReadingImage src={mobileDemo.src} alt={mobileDemo.alt} />
        )}
        {image && image.src !== preview?.src && (
          <ReadingImage src={image.src} alt={image.alt} />
        )}
      </Disclosure>
    </article>
  );
}
