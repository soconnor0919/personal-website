import Image from "next/image";
import { BrandMark } from "~/components/BrandMark";

export default function PortfolioHome({
  showMarks = false,
  portraitSizes = "(max-width: 480px) 64px, 88px",
}: {
  showMarks?: boolean;
  portraitSizes?: string;
}) {
  return (
    <>
      <div className="home-introduction">
        <header className="home-title">
          <h1>Sean O’Connor</h1>
          <Image
            src="/headshot.webp"
            alt="Portrait of Sean O’Connor"
            width={1200}
            height={1200}
            sizes={portraitSizes}
          />
        </header>
        <p className="home-bio">
          <span className="home-bio-lead">
            I’m an engineer with a background in robotics research. My focus now
            is building tools that solve problems outside the lab.
          </span>{" "}
          At Bucknell, I built tools to study how people interact with robots. I
          got my start in IT at Riverhead Raceway, writing software for race
          day. Today I run{" "}
          <a className="brand-inline" href="https://hadlock.tech">
            {showMarks && <BrandMark brand="hadlock" />}
            Hadlock Technologies
          </a>{" "}
          and study computer engineering at Boston University.
        </p>
      </div>

      <section id="work">
        <h2>Work</h2>
        <ul>
          <li className="home-lead-project">
            <a className="brand-link" href="/projects#racetix">
              {showMarks && <BrandMark brand="racetix" />}
              Racetix
            </a>{" "}
            <span className="home-project-description">
              Ticketing for race tracks, from online checkout to a QR scan at
              the gate.
            </span>
          </li>
          <li>
            <a className="brand-link" href="/projects#beenvoice">
              {showMarks && <BrandMark brand="beenvoice" />}
              beenvoice
            </a>{" "}
            <span className="home-project-description">
              Time tracking and invoicing for independent work.
            </span>
          </li>
          <li>
            <a className="brand-link" href="/projects#puter">
              {showMarks && <BrandMark brand="puter" />}
              Puter
            </a>{" "}
            <span className="home-project-description">
              A system monitor for macOS.
            </span>
          </li>
          <li>
            <a className="brand-link" href="/projects#manyangles">
              {showMarks && <BrandMark brand="manyangles" />}
              Manyangles
            </a>{" "}
            <span className="home-project-description">
              Shared photo albums for events.
            </span>
          </li>
        </ul>
        <p className="home-work-links">
          <a href="/projects">View all projects</a>
        </p>
      </section>

      <section id="research">
        <h2>Research</h2>
        <p>
          At Bucknell, I built{" "}
          <a
            className="brand-inline"
            href="https://github.com/soconnor0919/hristudio"
          >
            {showMarks && <BrandMark brand="hristudio" />}
            HRIStudio
          </a>{" "}
          so researchers could control a robot behind the scenes and record what
          happened. That work became my honors thesis and two IEEE RO-MAN
          papers. <a href="/publications">Read the papers</a>.
        </p>
      </section>

      <section id="experience">
        <h2>Experience</h2>
        <p>
          At Bucknell, I taught and tutored and led the electrical and
          mechanical work on our Chem-E-Car team.{" "}
          <a href="/experience">More about my experience</a>.{" "}
          <a href="/cv">Résumé &amp; CV</a>.
        </p>
      </section>

      <section id="about">
        <h2>Outside work</h2>
        <p>
          I follow Formula One, keep a <a href="/coffee">coffee map</a> for
          Lewisburg and Boston, and post <a href="/travel">photos from trips</a>
          . On one of my sites, it’s <a href="/october">still October 2019</a>.
        </p>
      </section>
    </>
  );
}
