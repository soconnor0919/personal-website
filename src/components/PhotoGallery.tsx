import { ReadingImage } from "~/components/ReadingImage";

export function PhotoGallery({
  title,
  images,
  alts,
}: {
  title: string;
  images: string[];
  alts: string[];
}) {
  return (
    <div
      className="plain-gallery"
      role="group"
      aria-label={`Photos from ${title}`}
    >
      {images.map((src, index) => (
        <ReadingImage gallery key={src} src={src} alt={alts[index] ?? title} />
      ))}
    </div>
  );
}
