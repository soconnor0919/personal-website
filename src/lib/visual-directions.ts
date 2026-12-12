export const visualDirections = [
  {
    id: "ambient",
    name: "Ambient light",
    description:
      "A broad, soft glow across a visibly gray surface. Continuous depth without a frame.",
  },
  {
    id: "grid",
    name: "Fine grid",
    description:
      "A quiet architectural grid on light gray. Structure behind the same reading layout.",
  },
  {
    id: "bands",
    name: "Tonal bands",
    description:
      "Full-width white and gray sections. Depth through broad changes in surface.",
  },
  {
    id: "field",
    name: "Geometric field",
    description:
      "One large diagonal plane in two light neutral grays. A bolder background, without clutter.",
  },
] as const;
export type VisualDirection = (typeof visualDirections)[number]["id"];
