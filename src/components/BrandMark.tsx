import Image from "next/image";

const marks: Readonly<Partial<Record<string, string>>> = {
  racetix: "/portfolio/marks/racetix.svg",
  beenvoice: "/portfolio/marks/beenvoice.svg",
  hadlock: "/portfolio/marks/hadlock.svg",
  kibu: "/portfolio/marks/kibu.svg",
  hadlockcms: "/portfolio/marks/hadlock.svg",
  bucknell: "/portfolio/marks/bucknell.png",
  "riverhead-raceway": "/portfolio/marks/riverhead-raceway.png",
  "boston-university": "/portfolio/marks/boston-university.png",
  puter: "/portfolio/marks/puter.png",
  manyangles: "/portfolio/marks/manyangles.svg",
  "application-hub": "/portfolio/application-hub/icon.svg",
  hristudio: "/portfolio/marks/hristudio.png",
  "coffee-map": "/portfolio/marks/coffee-map.png",
  pdf2md: "/portfolio/marks/pdf2md.png",
  "real-time-racing-statistics-platform": "/portfolio/marks/racehub.png",
  "personal-website": "/interlock-icon.svg",
};

export function BrandMark({ brand }: { brand: string }) {
  const src = marks[brand];
  if (!src) return null;

  return (
    <span
      className={
        brand === "coffee-map" ? "brand-mark brand-mark-dark" : "brand-mark"
      }
      aria-hidden="true"
    >
      <Image src={src} alt="" width={18} height={18} unoptimized />
    </span>
  );
}
