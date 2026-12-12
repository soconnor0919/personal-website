import Image from "next/image";
import dimensions from "~/lib/image-dimensions.json";

export function ReadingImage({
  src,
  alt,
  gallery = false,
  projectPreview = false,
}: {
  src: string;
  alt: string;
  gallery?: boolean;
  projectPreview?: boolean;
}) {
  const size = dimensions[src as keyof typeof dimensions];
  if (!size) {
    throw new Error(
      `Missing dimensions for ${src}. Run bun run images:update after adding image sources to src/lib/data.tsx.`,
    );
  }
  const narrow = !gallery && size.height > size.width * 1.6;
  return (
    <figure
      className={
        narrow ? "reading-image reading-image-narrow" : "reading-image"
      }
    >
      <a href={src} aria-label={`View full-size image: ${alt}`}>
        <Image
          src={src}
          alt={alt}
          {...size}
          sizes={
            narrow
              ? projectPreview
                ? "150px"
                : "240px"
              : gallery
                ? "(max-width: 600px) calc(100vw - 2rem), (max-width: 992px) calc((100vw - 3rem) / 2), 472px"
                : projectPreview
                  ? "(max-width: 700px) calc(100vw - 2rem), (max-width: 992px) calc((100vw - 4rem) / 2), 464px"
                  : "(max-width: 992px) calc(100vw - 2rem), 960px"
          }
          loading="lazy"
        />
      </a>
      {!projectPreview && (
        <figcaption>
          {alt} <a href={src}>View full size</a>
        </figcaption>
      )}
    </figure>
  );
}
