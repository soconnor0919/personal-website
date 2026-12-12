export function PageHeading({
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <header className="reading-page-heading">
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}
