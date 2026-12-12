"use client";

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
  return (
    <main id="main-content" className={className} tabIndex={-1}>
      {children}
    </main>
  );
}
