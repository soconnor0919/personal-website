"use client";

import { useState } from "react";

type Direction = "linked" | "roundel" | "name";
function Mark({ direction }: { direction: Direction }) {
  if (direction === "name")
    return (
      <span className="name-only-mark">
        Sean O’Connor<span>.</span>
      </span>
    );
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      {direction === "linked" ? (
        <g
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M43 28C35 20 18 22 16 33C13 48 45 44 43 61C41 75 22 77 14 68" />
          <path d="M66 24C50 24 43 35 43 49C43 65 50 76 66 76C82 76 88 65 88 49C88 35 82 24 66 24Z" />
        </g>
      ) : (
        <>
          <circle cx="50" cy="50" r="38" fill="currentColor" />
          <path
            d="M66 31H43C29 31 28 48 42 48H57C72 48 72 68 57 68H32"
            stroke="var(--mark-paper, #faf8f2)"
            strokeWidth="8"
            strokeLinecap="square"
          />
          <path
            d="M69 20L77 28"
            stroke="var(--mark-paper, #faf8f2)"
            strokeWidth="5"
          />
        </>
      )}
    </svg>
  );
}
const choices = [
  {
    id: "linked" as const,
    letter: "A",
    title: "Linked initials",
    description:
      "A bolder S and O sharing a curve. Compact, readable, and less formal.",
  },
  {
    id: "roundel" as const,
    letter: "B",
    title: "The roundel",
    description:
      "An S cut into an O-shaped disc. A distinct little symbol, even at favicon size.",
  },
  {
    id: "name" as const,
    letter: "C",
    title: "Name first",
    description:
      "A clean typographic signature. Your name becomes the identity.",
  },
];
export function IdentityChoices() {
  const [selected, setSelected] = useState<Direction>("linked");
  return (
    <div className="mark-study">
      <div className="mark-live-header" aria-label="Example site header">
        <div className="mark-live-brand">
          <Mark direction={selected} />
          {selected !== "name" && <span>Sean O’Connor</span>}
        </div>
        <span className="mark-example-links">
          Projects <span>Writing</span> <span>About</span>
        </span>
      </div>
      <p className="mark-helper" aria-live="polite">
        Previewing {choices.find((c) => c.id === selected)?.title}. Choose an
        option below to see it in the header.
      </p>
      <div className="mark-choice-grid">
        {choices.map((choice) => (
          <button
            type="button"
            className="mark-choice"
            aria-pressed={selected === choice.id}
            key={choice.id}
            onClick={() => setSelected(choice.id)}
          >
            <div className="mark-large">
              <Mark direction={choice.id} />
            </div>
            <div className="mark-choice-body">
              <h2>
                <span>{choice.letter}</span> {choice.title}
              </h2>
              <p>{choice.description}</p>
              <div className="mark-samples">
                <div>
                  <Mark direction={choice.id} />
                </div>
                <div className="mark-reversed">
                  <Mark direction={choice.id} />
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
      <p className="mark-helper">
        My preference is A for the site, with B worth considering if you want a
        stronger standalone icon. These are previews; the current site mark
        hasn’t changed.
      </p>
    </div>
  );
}
