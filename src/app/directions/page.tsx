import Link from "next/link";
import { portfolioStudies } from "~/lib/portfolio-studies";
import { visualDirections } from "~/lib/visual-directions";

export default function DirectionsPage() {
  return (
    <div className="direction-overview">
      <header>
        <h1>Portfolio studies</h1>
        <p>
          Five ways to present the same portrait, projects, research, and
          personal writing.
        </p>
      </header>
      <ul className="portfolio-study-list">
        {portfolioStudies.map(({ id, name, description }) => (
          <li key={id}>
            <Link href={`/directions/studies/${id}`} prefetch={false}>
              {name}
            </Link>
            <p>{description}</p>
          </li>
        ))}
      </ul>
      <p className="direction-archive">
        <Link href="/">Current homepage</Link> ·{" "}
        <Link href="/directions/field-notes">Field Notes</Link>
      </p>
      <h2 className="direction-archive-heading">Earlier background studies</h2>
      <ol className="direction-options">
        {visualDirections.map((direction, index) => (
          <li key={direction.id}>
            <Link href={`/directions/${direction.id}`}>
              <span
                className={`direction-swatch direction-swatch-${direction.id}`}
                aria-hidden="true"
              >
                <strong>Sean O’Connor</strong>
                <span>Software engineer & researcher</span>
                <i />
                <span>Selected work</span>
              </span>
              <span className="direction-option-number">0{index + 1}</span>
              <h2>{direction.name}</h2>
              <p>{direction.description}</p>
              <span className="direction-option-action">
                Open full-page comparison
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
