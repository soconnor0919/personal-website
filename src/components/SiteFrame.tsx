"use client";

import { useLayoutEffect, useRef } from "react";
import { play } from "~/lib/site-motion";
import { usePathname } from "next/navigation";

export function SiteFrame({ children }: React.PropsWithChildren) {
  const pathname = usePathname();
  const className =
    pathname === "/directions" || pathname.startsWith("/directions/")
      ? "direction-main"
      : pathname === "/ascii" || pathname.startsWith("/ascii/")
        ? "ascii-site-main"
        : pathname === "/coffee"
          ? "coffee-site-main"
          : pathname === "/october" ||
              pathname === "/identity" ||
              pathname === "/type-study"
            ? "site-main interior-page"
            : "reading-main";
  const main = useRef<HTMLElement>(null);
  const lastPath = useRef(pathname);
  useLayoutEffect(() => {
    const changed = lastPath.current !== pathname;
    lastPath.current = pathname;
    if (!changed || !main.current || className !== "reading-main") return;
    // Preserve the browser's scroll position for deep links and history.
    return play(main.current, { opacity: [0.68, 1] }, 0.2);
  }, [className, pathname]);
  return (
    <main ref={main} id="main-content" className={className} tabIndex={-1}>
      {children}
    </main>
  );
}
