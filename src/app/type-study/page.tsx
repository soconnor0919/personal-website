import type { Metadata } from "next";
import { JusticeComparison } from "~/components/JusticeComparison";

export const metadata: Metadata = {
  title: "Typography comparison — Sean O’Connor",
  robots: { index: false, follow: false },
};

export default function TypeStudyPage() {
  return (
    <div>
      <header className="archive-header">
        <p className="eyebrow">Typography study</p>
        <h1>A little more considered.</h1>
        <p>
          Native wrapping and Justice, side by side with the same font, size,
          and copy. This is a preview; the main site is unchanged.
        </p>
      </header>
      <JusticeComparison />
    </div>
  );
}
