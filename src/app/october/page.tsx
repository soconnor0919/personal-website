import type { Metadata } from "next";
import { Suspense } from "react";
import { OctoberCounter } from "~/components/OctoberCounter";

export const metadata: Metadata = {
  title: "October Today | Sean O'Connor",
  description: "See what day of October 2019 it is today.",
};

export default function OctoberPage() {
  return (
    <div className="flex min-h-[calc(100vh-12rem)] items-center justify-center py-8">
      <Suspense fallback={null}>
        <OctoberCounter />
      </Suspense>
    </div>
  );
}
