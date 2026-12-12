import type { Metadata } from "next";
import "~/styles/directions.css";

export const metadata: Metadata = {
  title: "Portfolio studies — Sean O’Connor",
  robots: { index: false, follow: false },
};

export default function DirectionsLayout({
  children,
}: React.PropsWithChildren) {
  return children;
}
