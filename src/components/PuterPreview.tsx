"use client";

import { useState } from "react";
import Image from "next/image";

const screenshots = [
  { src: "/portfolio/puter/01-processes-light.png", label: "Processes", alt: "Puter showing grouped processes and system activity in light mode" },
  { src: "/portfolio/puter/02-cpu-light.png", label: "CPU", alt: "Puter CPU performance summary with a live utilization graph" },
  { src: "/portfolio/puter/03-cpu-cores-light.png", label: "Cores", alt: "Puter showing individual CPU core utilization graphs" },
  { src: "/portfolio/puter/04-memory-light.png", label: "Memory", alt: "Puter memory performance and pressure overview" },
  { src: "/portfolio/puter/05-processes-dark.png", label: "Dark mode", alt: "Puter grouped process view in dark mode" },
] as const;

export function PuterPreview({ interactive = false, priority = false }: { interactive?: boolean; priority?: boolean }) {
  const [active, setActive] = useState(0);
  const screenshot = screenshots[active]!;

  return (
    <div className={`puter-preview ${active === 4 ? "puter-preview--dark" : ""} ${interactive ? "puter-preview--interactive" : ""}`}>
      <Image
        className="puter-preview-screen"
        src={screenshot.src}
        alt={screenshot.alt}
        fill
        sizes="(max-width: 700px) 100vw, 50vw"
        priority={priority}
      />
      {interactive && (
        <div className="puter-preview-controls" aria-label="Puter screenshots">
          {screenshots.map((item, index) => (
            <button
              key={item.src}
              type="button"
              aria-label={`Show ${item.label} screenshot`}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
