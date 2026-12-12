import type { Metadata } from "next";
import { CoffeeMirror } from "~/components/CoffeeMirror";
import "./coffee.css";

export const metadata: Metadata = {
  title: "Coffee Map — Lewisburg & Boston",
  description: "A curated map of coffee shops in Lewisburg, Pennsylvania, and near Boston University's campus and Fenway.",
};

export default function CoffeePage() {
  return <CoffeeMirror />;
}
