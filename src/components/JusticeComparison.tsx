"use client";

import { useState } from "react";
import { JusticeParagraph } from "~/components/JusticeParagraph";

const samples = [
  {
    label: "About",
    paragraphs: [
      "I started working on technology at Riverhead Raceway in 2020. Over time that grew from IT into building the website, live race systems, and software used around the track.",
      "At Bucknell, I studied Computer Science and Engineering, built tools for robotics research, and helped other students learn to build things. Now I’m at BU, aiming to finish my master’s in a year while continuing my own projects.",
    ],
  },
  {
    label: "Project description · beenvoice",
    paragraphs: [
      "Manage clients, track time, send recurring invoices, and follow payments across a web app and mobile companion. The Expo app includes iOS widgets, while shared domain logic and a background job worker support the product across platforms.",
    ],
  },
];

export function JusticeComparison() {
  const [width, setWidth] = useState(440);
  return (
    <div className="type-study">
      <div className="type-study-controls">
        <label htmlFor="column-width">
          Column width <output>{width}px</output>
        </label>
        <input
          id="column-width"
          type="range"
          min="280"
          max="500"
          step="10"
          value={width}
          onChange={(event) => setWidth(Number(event.target.value))}
        />
        <p>
          Both columns use Manrope at 15px. Drag to compare line breaks; columns
          shrink to fit smaller screens.
        </p>
      </div>
      {samples.map((sample) => (
        <section className="type-study-sample" key={sample.label}>
          <h2>{sample.label}</h2>
          <div className="type-study-grid">
            <div>
              <h3>
                Native wrapping <span>Current site</span>
              </h3>
              <div className="type-study-column" style={{ maxWidth: width }}>
                {sample.paragraphs.map((text) => (
                  <p className="type-study-paragraph" key={text}>
                    {text}
                  </p>
                ))}
              </div>
            </div>
            <div>
              <h3>
                Justice <span>Justified · conservative spacing</span>
              </h3>
              <div className="type-study-column" style={{ maxWidth: width }}>
                {sample.paragraphs.map((text) => (
                  <JusticeParagraph
                    className="type-study-paragraph"
                    text={text}
                    key={text}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
