import Link from "next/link";
import { awards, educationList, projects } from "~/lib/data";
import { projectId } from "~/components/ProjectEntry";
import {
  visualDirections,
  type VisualDirection,
} from "~/lib/visual-directions";

const titles = [
  "Racetix",
  "beenvoice",
  "Application Hub",
  "Puter",
  "Manyangles",
  "hadlockCMS",
];
const publications = [
  {
    year: "2026",
    title:
      "A Web-Based Wizard-of-Oz Platform for Collaborative and Reproducible Human-Robot Interaction Research",
    venue: "Honors thesis",
    href: "/api/publications/honors-thesis.pdf",
  },
  {
    year: "2025",
    title:
      "Collaborative and Reproducible HRI Research Through a Web-Based Wizard-of-Oz Platform",
    venue: "IEEE RO-MAN",
    href: "/api/publications/ROMAN25_0574_FI.pdf",
  },
  {
    year: "2024",
    title:
      "HRIStudio: A Framework for Wizard-of-Oz Experiments in Human-Robot Interaction Studies",
    venue: "IEEE RO-MAN late-breaking report",
    href: "/api/publications/hristudio-lbr.pdf",
  },
];

export function DirectionPreview({
  direction,
}: {
  direction: VisualDirection;
}) {
  return (
    <div className={`direction-preview direction-${direction}`}>
      <nav
        className="direction-switcher"
        aria-label="Compare background treatments"
      >
        <Link href="/directions">All backgrounds</Link>
        {visualDirections.map(({ id, name }, index) => (
          <Link
            key={id}
            href={`/directions/${id}`}
            aria-current={direction === id ? "page" : undefined}
          >
            {index + 1}. {name}
          </Link>
        ))}
      </nav>
      <div className="direction-shell">
        <header className="direction-header">
          <Link className="direction-brand" href="/">
            Sean O’Connor
          </Link>
          <nav className="direction-nav" aria-label="Portfolio navigation">
            <a href="#work">Work</a>
            <a href="#research">Research</a>
            <a href="#about">About</a>
            <Link href="/cv">Résumé & CV</Link>
          </nav>
        </header>
        <div className="direction-content">
          <header className="direction-intro">
            <p className="direction-eyebrow">
              Software engineering · Research · Boston
            </p>
            <h1>Sean O’Connor</h1>
            <p className="direction-lead">
              I’m a software engineer and researcher in Boston. I build web
              applications, native apps, and the systems behind them.
            </p>
            <p className="direction-bio">
              I’m working toward a master’s in Computer Engineering at Boston
              University and run{" "}
              <a href="https://hadlock.tech">Hadlock Technologies</a>. Before
              that, I studied Computer Science and Engineering at Bucknell.
            </p>
          </header>
          <section
            id="work"
            className="direction-section direction-work"
            aria-labelledby="direction-work-title"
          >
            <div className="direction-section-heading">
              <span className="direction-section-number" aria-hidden="true">
                01
              </span>
              <h2 id="direction-work-title">Selected work</h2>
            </div>
            <p className="direction-section-intro">
              I started working on technology at{" "}
              <a href="https://riverheadraceway.com">Riverhead Raceway</a> in
              2020. That grew from IT into the website, live race systems, and
              software used around the track. Through Hadlock, I also build and
              operate software for other businesses.
            </p>
            <ul className="direction-projects" role="list">
              {titles.map((title, index) => {
                const project = projects.find((item) => item.title === title);
                if (!project) return null;
                return (
                  <li key={title} className="direction-project">
                    <div className="direction-project-copy">
                      <span
                        className="direction-project-number"
                        aria-hidden="true"
                      >
                        0{index + 1}
                      </span>
                      <h3>
                        <Link href={`/projects#${projectId(project)}`}>
                          {project.title}
                        </Link>
                      </h3>
                      <p>{project.description}</p>
                      <Link
                        className="direction-project-link"
                        href={`/projects#${projectId(project)}`}
                        aria-label={`Read about ${project.title}`}
                      >
                        Read about the project
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
            <p>
              <Link href="/projects">All projects</Link>, including robotics,
              machine learning, embedded systems, and smaller experiments.
            </p>
          </section>
          <section
            id="research"
            className="direction-section direction-research"
            aria-labelledby="direction-research-title"
          >
            <div className="direction-section-heading">
              <span className="direction-section-number" aria-hidden="true">
                02
              </span>
              <h2 id="direction-research-title">Research</h2>
            </div>
            <div className="direction-research-body">
              <p>
                At Bucknell, I built{" "}
                <a href="https://github.com/soconnor0919/hristudio">
                  HRIStudio
                </a>
                , a web-based platform for Wizard-of-Oz experiments in
                human–robot interaction. The work focuses on making studies
                easier to design, run, and reproduce across different robots.
              </p>
              <p>
                That became two first-author publications at IEEE RO-MAN and my
                honors thesis, advised by L. Felipe Perrone.
              </p>
              <ul className="direction-publications" role="list">
                {publications.map((publication) => (
                  <li key={publication.year}>
                    <span className="direction-year">{publication.year}</span>
                    <div>
                      <a href={publication.href}>{publication.title}</a>
                      <span className="direction-venue">
                        {publication.venue}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
              <p>
                <Link href="/publications">
                  Publications, slides, and abstracts
                </Link>{" "}
                ·{" "}
                <a href="https://scholar.google.com/citations?hl=en&user=OCgINDcAAAAJ">
                  Google Scholar
                </a>
              </p>
            </div>
          </section>
          <section
            id="about"
            className="direction-section direction-about"
            aria-labelledby="direction-about-title"
          >
            <div className="direction-section-heading">
              <span className="direction-section-number" aria-hidden="true">
                03
              </span>
              <h2 id="direction-about-title">Background & beyond</h2>
            </div>
            <div className="direction-about-body">
              <p>
                I’m into specialty coffee, Formula One, and travel. I cofounded
                Bucknell’s Coffee Society and made a{" "}
                <Link href="/coffee">coffee map for Lewisburg and Boston</Link>.
                There are also some{" "}
                <Link href="/travel">photos from trips</Link> and a website
                where it’s <Link href="/october">still October 2019</Link>.
              </p>
              <p>
                I keep <Link href="/blog">notes and tutorials</Link> here, too.
              </p>
              <h3>Education</h3>
              <ul role="list">
                {educationList.map((entry) => (
                  <li key={entry.institution}>
                    <strong>{entry.institution}</strong>. {entry.degree}.{" "}
                    {entry.graduated ? "" : "Expected "}
                    {entry.expectedGraduation}.
                    {entry.engineeringGpa && (
                      <>
                        {" "}
                        GPA: {entry.gpa}; engineering GPA:{" "}
                        {entry.engineeringGpa}.
                      </>
                    )}
                  </li>
                ))}
              </ul>
              <h3>Recognition</h3>
              <ul role="list">
                {awards.map((award) => (
                  <li key={award.title}>
                    <strong>{award.title}</strong>, {award.organization},{" "}
                    {award.year}.
                    {award.description && <> {award.description}.</>}
                  </li>
                ))}
              </ul>
              <p>
                <Link href="/experience">
                  Full experience, teaching, and activities
                </Link>{" "}
                · <Link href="/articles">In the media</Link>
              </p>
            </div>
          </section>
          <footer className="direction-footer">
            <nav aria-label="Contact links">
              <a href="mailto:sean@soconnor.dev">Email</a>
              <a href="https://github.com/soconnor0919">GitHub</a>
              <a href="https://linkedin.com/in/bu-soconnor">LinkedIn</a>
            </nav>
            <p>© {new Date().getFullYear()} Sean O’Connor</p>
          </footer>
        </div>
      </div>
    </div>
  );
}
