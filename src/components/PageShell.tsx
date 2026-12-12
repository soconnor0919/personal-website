import type { ReactNode } from "react";

export function PageShell({
  as: Element = "div",
  className,
  heading,
  headingLinks,
  children,
}: {
  as?: "div" | "article";
  className?: string;
  heading: ReactNode;
  headingLinks?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Element
      className={className ? `directory-page ${className}` : "directory-page"}
    >
      <div className="directory-heading">
        {heading}
        {headingLinks}
      </div>
      <div className="directory-content">{children}</div>
    </Element>
  );
}
