"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLayoutEffect, useState, useRef } from "react";
import { play } from "~/lib/site-motion";

const sizes = "(max-width: 560px) 80vw, (max-width: 860px) 400px, 36vw";

const photos = [
  {
    src: "/trips/engr290/P1013747.webp",
    caption: "Florence, Italy",
    alt: "The Duomo above the rooftops of Florence",
    trip: "engr290",
  },
  {
    src: "/trips/silverstone/_1035764.webp",
    caption: "Silverstone, UK",
    alt: "Oscar Piastri taking a turn at Silverstone",
    trip: "silverstone",
  },
  {
    src: "/trips/sca2024/plane.webp",
    caption: "Chicago, Illinois",
    alt: "Chicago’s shoreline seen from the plane",
    trip: "sca2024",
  },
  {
    src: "/trips/roman2024/IMG_3951.webp",
    caption: "Pasadena, CA",
    alt: "Sean presenting HRIStudio at IEEE RO-MAN",
    trip: "roman2024",
  },
  {
    src: "/trips/imola2024/IMG_2050.webp",
    caption: "Imola, Italy",
    alt: "Fans’ flags along the fence at the Imola Grand Prix",
    trip: "imola2024",
  },
  {
    src: "/trips/engr290/_1024461.webp",
    caption: "Paris, France",
    alt: "The Seine from the Eiffel Tower",
    trip: "engr290",
  },
];

function Postmark() {
  return (
    <svg className="postmark" viewBox="0 0 166 102" aria-hidden="true">
      <defs>
        <path
          id="postmark-ring"
          d="M 78,51 A 36,36 0 1 1 150,51 A 36,36 0 1 1 78,51"
        />
      </defs>
      <g stroke="currentColor" strokeWidth="2" fill="none">
        <circle cx="114" cy="51" r="47" />
        <circle cx="114" cy="51" r="30" strokeWidth="1.3" />
        {[36, 46, 56, 66].map((y) => (
          <path key={y} d={`M2 ${y} q9 -6 18 0 t18 0 t18 0 t17 0`} />
        ))}
        <path
          d="M93 52 133 36 118 69 111 56 93 52ZM111 56 133 36M111 56 107 65 115 62"
          strokeLinejoin="round"
        />
      </g>
      <text
        fill="currentColor"
        fontSize="10.5"
        fontWeight="700"
        letterSpacing="2.2"
      >
        <textPath href="#postmark-ring" startOffset="25%" textAnchor="middle">
          POSTCARD
        </textPath>
      </text>
      <text
        fill="currentColor"
        fontSize="10"
        fontWeight="700"
        letterSpacing="2"
      >
        <textPath href="#postmark-ring" startOffset="75%" textAnchor="middle">
          S. O’CONNOR
        </textPath>
      </text>
      <circle cx="75" cy="51" r="2" fill="currentColor" />
      <circle cx="153" cy="51" r="2" fill="currentColor" />
    </svg>
  );
}

export function Postcards() {
  const [index, setIndex] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const front = useRef<HTMLDivElement>(null);
  const direction = useRef(0);
  const step = (n: number) => {
    direction.current = n;
    setIndex((i) => (i + n + photos.length) % photos.length);
  };

  // Keep the focused controls mounted. The entire print, including its
  // handwriting and postmark, comes from the chosen side of the stack.
  useLayoutEffect(() => {
    if (!front.current || !direction.current) return;
    const from =
      direction.current > 0
        ? "translate(-4%, -1.5%) rotate(-8deg)"
        : "translate(-3%, 1%) rotate(5deg)";
    return play(front.current, { transform: [from, "none"] }, 0.42);
  }, [index]);
  const photo = photos[index]!;
  return (
    <section
      aria-label="Travel postcards"
      aria-roledescription="carousel"
      className="postcards"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          step(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="print-stack">
        {[-1, 1].map((offset) => {
          const image =
            photos[(index + offset + photos.length) % photos.length]!;
          return (
            <div
              key={offset}
              className={offset === 1 ? "print print-1" : "print print-2"}
              aria-hidden="true"
            >
              <div className="photo">
                <Image
                  fill
                  alt=""
                  src={image.src}
                  sizes={sizes}
                  loading="eager"
                />
              </div>
            </div>
          );
        })}
        <div className="print print-0" ref={front}>
          <div className="photo">
            <Image
              key={photo.src}
              fill
              alt={photo.alt}
              src={photo.src}
              sizes={sizes}
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <Link
            href={`/travel#${photo.trip}`}
            className="photo-link"
            aria-label={`See photos from ${photo.caption}`}
            onTouchStart={(e) => {
              const touch = e.touches[0];
              start.current =
                touch && e.touches.length === 1
                  ? { x: touch.clientX, y: touch.clientY }
                  : null;
            }}
            onTouchCancel={() => {
              start.current = null;
            }}
            onTouchEnd={(e) => {
              const origin = start.current;
              start.current = null;
              const end = e.changedTouches[0];
              if (!origin || !end) return;
              const dx = end.clientX - origin.x;
              if (
                Math.abs(dx) > Math.max(50, Math.abs(end.clientY - origin.y))
              ) {
                if (e.cancelable) e.preventDefault();
                step(dx < 0 ? 1 : -1);
              }
            }}
          />
          <div className="print-caption">
            <span aria-hidden="true">{photo.caption}</span>
            <div className="turn">
              <button
                type="button"
                aria-label="Previous postcard"
                onClick={() => step(-1)}
              >
                <ArrowLeft aria-hidden="true" size={19} />
              </button>
              <span aria-hidden="true">
                {index + 1} / {photos.length}
              </span>
              <button
                type="button"
                aria-label="Next postcard"
                onClick={() => step(1)}
              >
                <ArrowRight aria-hidden="true" size={19} />
              </button>
            </div>
          </div>
          <Postmark />
        </div>
      </div>
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {photo.caption}, photo {index + 1} of {photos.length}
      </span>
    </section>
  );
}
