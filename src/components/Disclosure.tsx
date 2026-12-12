import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "~/lib/utils";

/** A quiet, progressively enhanced alternative to a client-side accordion. */
export function Disclosure({
  title,
  meta,
  children,
  className,
}: {
  title: string;
  meta?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <details className={cn("reading-disclosure", className)}>
      <summary>
        <span>{title}</span>
        {meta && <span className="disclosure-meta">{meta}</span>}
        <ChevronDown size={18} aria-hidden="true" />
      </summary>
      <div className="disclosure-content">{children}</div>
    </details>
  );
}
