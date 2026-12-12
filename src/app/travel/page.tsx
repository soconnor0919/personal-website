import { PhotoGallery } from "~/components/PhotoGallery";
import { PageShell } from "~/components/PageShell";
import { PageHeading } from "~/components/PageHeading";
import { travel } from "~/lib/data";

export const metadata = { title: "Trips & interests" };

export default function TripsPage() {
  return (
    <PageShell
      heading={
        <PageHeading
          title="Trips & interests"
          description="Coffee, race weekends, conferences, and places I’ve visited."
        />
      }
    >
      {travel.map((trip) => (
        <article key={trip.id} id={trip.id} className="trip-entry">
          <h2>{trip.title}</h2>
          <p>{trip.description}</p>
          <p className="plain-meta">{trip.tags.join(" · ")}</p>
          <PhotoGallery
            title={trip.title}
            images={trip.images}
            alts={trip.alts}
          />
        </article>
      ))}
    </PageShell>
  );
}
