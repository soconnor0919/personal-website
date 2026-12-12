"use client";

import { useEffect, useRef, useState } from "react";
import { lineText, prepare, solve } from "@kitlangton/justice";

type DisplayLine = {
  text: string;
  spacing: number;
  tracking: number;
  opening: number;
};

export function JusticeParagraph({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [lines, setLines] = useState<DisplayLine[] | null>(null);

  useEffect(() => {
    const paragraph = ref.current;
    if (!paragraph) return;
    let disposed = false;
    let observer: ResizeObserver | undefined;
    let frame = 0;

    void document.fonts.ready.then(() => {
      if (disposed) return;
      let prepared: ReturnType<typeof prepare> | null = null;
      let measuredFont = "";
      const update = () => {
        if (disposed) return;
        const width = paragraph.getBoundingClientRect().width;
        if (width <= 0) return;
        const style = getComputedStyle(paragraph);
        const fontKey = [
          style.fontFamily,
          style.fontSize,
          style.fontWeight,
          style.fontStyle,
          style.fontStretch,
        ].join("|");
        if (!prepared || measuredFont !== fontKey) {
          const probe = document.createElement("span");
          Object.assign(probe.style, {
            position: "absolute",
            visibility: "hidden",
            whiteSpace: "pre",
            fontFamily: style.fontFamily,
            fontSize: style.fontSize,
            fontWeight: style.fontWeight,
            fontStyle: style.fontStyle,
            fontStretch: style.fontStretch,
            fontKerning: "none",
            fontVariantLigatures: "none",
            letterSpacing: "0px",
            wordSpacing: "0px",
          });
          probe.setAttribute("aria-hidden", "true");
          document.body.appendChild(probe);
          prepared = prepare(text, (fragment) => {
            probe.textContent = fragment;
            return probe.getBoundingClientRect().width;
          });
          prepared.hyphenation = undefined;
          probe.remove();
          measuredFont = fontKey;
        }
        const measured = prepared;
        const layout = solve(measured, width, {
          mode: "balanced",
          tracking: 0.3,
          stretch: 0.6,
          shrink: 0.25,
          hanging: 0,
          opening: 0,
        });
        setLines(
          layout.lines.length &&
            layout.lines.every((line) => line.residual >= -0.5)
            ? layout.lines.map((line) => ({
                text: lineText(measured, line),
                spacing: line.wordSpacing,
                tracking: line.tracking,
                opening: line.opening,
              }))
            : null,
        );
      };
      let previousWidth = -1;
      observer = new ResizeObserver(([entry]) => {
        const width = entry?.contentRect.width ?? 0;
        if (Math.abs(width - previousWidth) < 0.25) return;
        previousWidth = width;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(update);
      });
      observer.observe(paragraph);
      update();
    });
    return () => {
      disposed = true;
      observer?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [text]);

  return (
    <p
      ref={ref}
      className={`justice-paragraph ${className}`}
      data-typeset={lines ? "justice" : "native"}
    >
      {lines
        ? lines.map((line, i) => (
            <span
              key={i}
              className="justice-line"
              style={{
                wordSpacing: line.spacing,
                letterSpacing: line.tracking,
                marginLeft: -line.opening,
              }}
            >
              {line.text}
              {i < lines.length - 1 ? " " : ""}
            </span>
          ))
        : text}
    </p>
  );
}
