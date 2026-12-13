import { animate } from "motion/mini";

// Each effect starts from an already rendered page. The resting state
// belongs to CSS so cancelling a turn or changing preferences is safe.
export function play(
  element: HTMLElement,
  keyframes: Parameters<typeof animate>[1],
  duration: number,
) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches) return;
  const animation = animate(element, keyframes, {
    duration,
    ease: [0.18, 0.82, 0.24, 1],
  });
  const cancel = () => animation.cancel();
  reduced.addEventListener("change", cancel, { once: true });
  return () => {
    reduced.removeEventListener("change", cancel);
    cancel();
  };
}
