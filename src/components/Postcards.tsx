"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState, useRef } from "react";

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
  const start = useRef<number | null>(null);
  const step = (n: number) =>
    setIndex((i) => (i + n + photos.length) % photos.length);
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
        {[2, 1, 0].map((offset) => {
          const image = photos[(index + offset) % photos.length]!;
          return (
            <div
              key={image.src}
              className={`print print-${offset}`}
              aria-hidden={offset !== 0}
            >
              <div className="photo">
                <Image
                  fill
                  alt={offset === 0 ? image.alt : ""}
                  src={image.src}
                  sizes="(max-width: 560px) 80vw, (max-width: 860px) 400px, 36vw"
                  loading="eager"
                  fetchPriority={offset === 0 ? "high" : "auto"}
                />
              </div>
            </div>
          );
        })}
        <Link
          href={`/travel#${photo.trip}`}
          className="photo-link"
          aria-label={`See photos from ${photo.caption}`}
          onTouchStart={(e) => {
            start.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchCancel={() => {
            start.current = null;
          }}
          onTouchEnd={(e) => {
            if (start.current !== null) {
              const delta =
                (e.changedTouches[0]?.clientX ?? start.current) - start.current;
              if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1);
              start.current = null;
            }
          }}
        />
        <div className="print-caption">
          <span aria-live="polite" aria-atomic="true">
            {photo.caption}
            <span className="sr-only">
              , photo {index + 1} of {photos.length}
            </span>
          </span>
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
    </section>
  );
}
