import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { DirectionPreview } from "~/components/DirectionPreview";
import { visualDirections } from "~/lib/visual-directions";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...visualDirections.map(({ id }) => ({ style: id })),
    ...["letter", "editorial", "index", "gallery"].map((style) => ({ style })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ style: string }>;
}): Promise<Metadata> {
  const { style } = await params;
  const direction = visualDirections.find(({ id }) => id === style);
  return { title: `${direction?.name ?? "Visual direction"} — Sean O’Connor` };
}

export default async function DirectionPage({
  params,
}: {
  params: Promise<{ style: string }>;
}) {
  const { style } = await params;
  const direction = visualDirections.find(({ id }) => id === style);
  if (["letter", "editorial", "index", "gallery"].includes(style))
    redirect("/directions");
  if (!direction) notFound();
  return <DirectionPreview direction={direction.id} />;
}
