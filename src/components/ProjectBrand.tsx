import Image from "next/image";
import localFont from "next/font/local";

const geologica = localFont({
  src: "../../public/portfolio/fonts/geologica.woff2",
  display: "swap",
  weight: "100 900",
});

export function ProjectBrand({ name }: { name: string }) {
  if (name === "Racetix" || name === "beenvoice") {
    return (
      <span className={`project-brand project-brand--${name.toLowerCase()}`}>
        <Image
          src={name === "Racetix" ? "/portfolio/racetix-logo.svg" : "/portfolio/beenvoice-logo.svg"}
          alt={name}
          width={name === "Racetix" ? 1614 : 2970}
          height={name === "Racetix" ? 304 : 436}
        />
      </span>
    );
  }

  if (name === "Application Hub") {
    return <span className="project-brand project-brand--application-hub"><Image src="/portfolio/application-hub/icon.svg" alt="" width={30} height={30} /><span>Application Hub</span></span>;
  }

  if (name === "Puter") {
    return (
      <span className="project-brand project-brand--puter">
        <Image src="/portfolio/puter/icon.png" alt="" width={30} height={30} />
        <span>Puter</span>
      </span>
    );
  }

  if (name === "Manyangles") {
    return (
      <span className={`project-brand project-brand--manyangles ${geologica.className}`}>
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M14 4H8a4 4 0 0 0-4 4v6M18 4h6a4 4 0 0 1 4 4v6M28 18v6a4 4 0 0 1-4 4h-6M14 28H8a4 4 0 0 1-4-4v-6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <circle cx="21" cy="11" r="2.25" fill="currentColor" />
          <path d="m8.5 22 5-6.2a1.7 1.7 0 0 1 2.6-.1l2.6 2.9 1.7-1.8a1.7 1.7 0 0 1 2.5 0l1.6 1.8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>Manyangles</span>
      </span>
    );
  }

  return <span>{name}</span>;
}
