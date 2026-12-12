import type { Metadata } from "next";
import { PageHeading } from "~/components/PageHeading";
import { IdentityChoices } from "~/components/IdentityChoices";
export const metadata: Metadata = {
  title: "Identity directions",
  robots: { index: false, follow: false },
};
export default function IdentityPage() {
  return (
    <div>
      <PageHeading
        eyebrow="Identity · second round"
        title="A little less formal"
        description="Stronger shapes, fewer fine lines, and a better fit for the more personal site."
      />
      <IdentityChoices />
    </div>
  );
}
