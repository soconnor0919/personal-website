import Image from "next/image";
import Link from "next/link";
import { BrandMark } from "~/components/BrandMark";
import { PageShell } from "~/components/PageShell";
import { PageHeading } from "~/components/PageHeading";
import {
  experiences,
  educationList,
  awards,
  conferences,
  technicalSkills,
  relevantCoursework,
} from "~/lib/data";
import "./experience.css";

const sections = [
  {
    type: "professional",
    title: "Work",
    id: "professional-experience",
  },
  { type: "research", title: "Research", id: "research-experience" },
  { type: "teaching", title: "Teaching", id: "teaching-experience" },
  { type: "leadership", title: "Leadership", id: "leadership-and-activities" },
];

const organizationMarks: Readonly<Partial<Record<string, string>>> = {
  "Boston University": "boston-university",
  "Bucknell University": "bucknell",
  "Hadlock Technologies LLC": "hadlock",
  Kibu: "kibu",
  "Riverhead Raceway": "riverhead-raceway",
};

function groupRoles(type: string) {
  const groups = new Map<string, typeof experiences>();

  for (const entry of experiences) {
    if (entry.type !== type) continue;
    const organization = entry.organization.includes("Bucknell")
      ? "Bucknell University"
      : entry.organization;
    const roles = groups.get(organization);
    if (roles) roles.push(entry);
    else groups.set(organization, [entry]);
  }

  return Array.from(groups);
}

function OrganizationName({ name }: { name: string }) {
  const mark = organizationMarks[name];
  return (
    <>
      {mark && <BrandMark brand={mark} />}
      {name}
    </>
  );
}

export const metadata = { title: "Experience" };
export default function ExperiencePage() {
  return (
    <PageShell
      heading={
        <div className="experience-intro">
          <Image
            alt="Portrait of Sean O’Connor"
            src="/headshot.webp"
            width={144}
            height={144}
            priority
          />
          <PageHeading
            title="Experience"
            description="I’m a software engineer at Kibu and the founder of Hadlock Technologies. I got my start at Riverhead Raceway, where I ran IT and wrote software for race day."
          />
        </div>
      }
      headingLinks={
        <div className="experience-nav">
          <nav
            className="directory-section-links"
            aria-label="Experience sections"
          >
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                {section.title}
              </a>
            ))}
            <a href="#education">Education</a>
            <a href="#skills">Skills</a>
            <a href="#recognition">Recognition</a>
          </nav>
          <Link href="/cv">Résumé &amp; CV</Link>
        </div>
      }
    >
      <div className="experience-page">
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="experience-section"
          >
            <h2>{section.title}</h2>
            <div className="experience-entries">
              {groupRoles(section.type).map(([organization, roles]) => (
                <div className="experience-organization" key={organization}>
                  <header className="experience-entry-heading">
                    <h3>
                      <OrganizationName name={organization} />
                    </h3>
                    {roles[0]?.location && <span>{roles[0].location}</span>}
                  </header>
                  {roles.map((role) => (
                    <article className="experience-role" key={role.title}>
                      <div className="experience-entry-heading">
                        <h4>{role.title}</h4>
                        <span>{role.period}</span>
                      </div>
                      {role.organization !== organization && (
                        <p className="experience-affiliation">
                          {role.organization.replace(
                            ", Bucknell University",
                            "",
                          )}
                        </p>
                      )}
                      {role.description[0] && <p>{role.description[0]}</p>}
                      {role.description.length > 1 && (
                        <details>
                          <summary>
                            Role details
                            <span className="sr-only"> for {role.title}</span>
                          </summary>
                          <ul>
                            {role.description.slice(1).map((line) => (
                              <li key={line}>{line}</li>
                            ))}
                          </ul>
                        </details>
                      )}
                    </article>
                  ))}
                </div>
              ))}
              {section.type === "research" && (
                <Link href="/publications">Publications and thesis</Link>
              )}
            </div>
          </section>
        ))}
        <section id="education" className="experience-section">
          <h2>Education</h2>
          <div className="experience-entries">
            {educationList.map((entry) => (
              <article
                className="experience-organization"
                key={entry.institution}
              >
                <header className="experience-entry-heading">
                  <h3>
                    <OrganizationName name={entry.institution} />
                  </h3>
                  <span>
                    {entry.graduated ? "" : "Expected "}
                    {entry.expectedGraduation}
                  </span>
                </header>
                <p>{entry.degree}</p>
                {entry.engineeringGpa && (
                  <p className="experience-affiliation">
                    GPA {entry.gpa} · Engineering GPA {entry.engineeringGpa}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
        <section id="skills" className="experience-section">
          <h2>Tools & skills</h2>
          <div className="experience-entries">
            <details>
              <summary>Technical skills</summary>
              <dl className="experience-skills">
                {Object.entries(technicalSkills).map(([category, skills]) => (
                  <div key={category}>
                    <dt>{category}</dt>
                    <dd>{skills.join(" · ")}</dd>
                  </div>
                ))}
              </dl>
            </details>
            <details>
              <summary>Relevant coursework</summary>
              <ul>
                {relevantCoursework.map((course) => (
                  <li key={course}>{course}</li>
                ))}
              </ul>
            </details>
          </div>
        </section>
        <section id="recognition" className="experience-section">
          <h2>Talks & recognition</h2>
          <div className="experience-entries">
            {conferences.map((item) => (
              <article className="experience-organization" key={item.title}>
                <header className="experience-entry-heading">
                  <h3>{item.title}</h3>
                  <span>
                    {item.date} · {item.location}
                  </span>
                </header>
                <p>{item.presentation}</p>
                {item.youtubeUrl && (
                  <a href={item.youtubeUrl} target="_blank" rel="noreferrer">
                    Watch talk
                  </a>
                )}
              </article>
            ))}
            <details className="experience-awards">
              <summary>
                Awards & recognition <span>{awards.length}</span>
              </summary>
              {awards.map((item) => (
                <article className="experience-role" key={item.title}>
                  <h3>{item.title}</h3>
                  <p className="experience-affiliation">
                    {item.organization} · {item.year}
                  </p>
                  <p>{item.description}</p>
                </article>
              ))}
            </details>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
