import Image from "next/image";

export function ApplicationHubPreview() {
  return (
    <div className="application-hub-preview">
      <Image
        src="/portfolio/application-hub/demo-detail.webp"
        alt="Application Hub’s public demo: fictional applications, status summaries, and a linked interview conversation"
        fill
        sizes="(max-width: 700px) 100vw, 50vw"
      />
    </div>
  );
}
