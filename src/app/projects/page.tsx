import { ProjectEntry, projectId } from "~/components/ProjectEntry";
import { projects } from "~/lib/data";
import { PageShell } from "~/components/PageShell";
import { PageHeading } from "~/components/PageHeading";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects — Sean O’Connor",
  description: "Software, research, and experiments by Sean O’Connor.",
};

const groups = [
  {
    id: "products",
    title: "Products and client work",
    projects: [
      "racetix",
      "beenvoice",
      "puter",
      "real-time-racing-statistics-platform",
      "manyangles",
      "hadlockcms",
      "application-hub",
    ],
  },
  {
    id: "research-and-engineering",
    title: "Research and engineering",
    projects: [
      "hristudio",
      "f1-halo-removal-via-video-inpainting",
      "autonomous-vehicle-control-system-chem-e-car-competition",
      "nand2tetris-implementation-eceg-431",
      "llm-fine-tuning-on-device-inference-pipeline",
      "formula-one-performance-prediction-using-machine-learning",
    ],
  },
];
const byId = new Map(projects.map((project) => [projectId(project), project]));
const groupedIds = new Set(groups.flatMap((group) => group.projects));

export default function ProjectsPage() {
  return (
    <PageShell
      heading={
        <PageHeading
          title="Projects"
          description="Software I’ve built, research projects, and open-source work."
        />
      }
      headingLinks={
        <nav className="directory-section-links" aria-label="Project sections">
          <a href="#products">Products</a>
          <a href="#research-and-engineering">Research and engineering</a>
          <a href="#open-source">Open source</a>
          <a href="#experiments">Experiments</a>
        </nav>
      }
    >
      {groups.map((group) => (
        <section key={group.id} id={group.id} className="project-section">
          <h2>{group.title}</h2>
          <div className="project-grid">
            {group.projects.map((id) => {
              const project = byId.get(id);
              return project ? (
                <ProjectEntry key={id} project={project} />
              ) : null;
            })}
          </div>
        </section>
      ))}
      <section id="open-source" className="project-section">
        <h2>Open source</h2>
        <ul>
          <li>
            I contributed 1080-line ultrawide support and resolution display
            fixes to{" "}
            <a href="https://github.com/Dyotson/ForzaHorizon1-ReImagined/pull/249">
              Forza Horizon 1: ReImagined
            </a>
            .
          </li>
          <li>
            I proposed a fix for revoked sign-in tokens in{" "}
            <a href="https://github.com/jellyfin/Swiftfin/pull/2386">
              Swiftfin
            </a>
            .
          </li>
        </ul>
      </section>
      <section id="experiments" className="project-section">
        <h2>Experiments and tutorials</h2>
        <div className="project-grid">
          {projects
            .filter((project) => !groupedIds.has(projectId(project)))
            .map((project) => (
              <ProjectEntry key={project.title} project={project} />
            ))}
        </div>
      </section>
    </PageShell>
  );
}
