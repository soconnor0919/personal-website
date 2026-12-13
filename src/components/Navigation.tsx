"use client";

import Link from "next/link";
import { play } from "~/lib/site-motion";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, Menu, X } from "lucide-react";

const pages = [
  { href: "/projects", label: "Projects" },
  { href: "/publications", label: "Research" },
  { href: "/blog", label: "Writing" },
  { href: "/travel", label: "Travel" },
  { href: "/experience", label: "Experience" },
  { href: "/cv", label: "CV", accessibleLabel: "Résumé & CV" },
];

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const links = useRef<HTMLUListElement>(null);
  const previous = useRef<HTMLAnchorElement | null>(null);

  useLayoutEffect(() => {
    const active =
      links.current?.querySelector<HTMLAnchorElement>(
        'a[aria-current="page"]',
      ) ?? null;
    const last = previous.current;
    previous.current = active;
    if (!active || active === last) return;
    const line = active.querySelector<HTMLElement>(".nav-underline");
    if (!line?.offsetWidth) return;
    const from = last?.getBoundingClientRect();
    const to = active.getBoundingClientRect();
    const origin = from?.width
      ? `translateX(${from.left - to.left}px) scaleX(${from.width / to.width})`
      : "scaleX(0)";
    return play(line, { transform: [origin, "none"] }, 0.25);
  }, [pathname]);

  useLayoutEffect(() => {
    if (open && links.current) {
      return play(
        links.current,
        { opacity: [0.65, 1], transform: ["translateY(-5px)", "none"] },
        0.18,
      );
    }
  }, [open]);

  if (pathname === "/directions" || pathname.startsWith("/directions/"))
    return null;
  if (pathname === "/ascii" || pathname.startsWith("/ascii/")) return null;
  if (pathname === "/coffee")
    return (
      <header className="plain-header plain-header--map">
        <nav aria-label="Main navigation">
          <Link
            href="/"
            className="plain-brand"
            aria-label="Sean O’Connor, home"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Sean O’Connor
          </Link>
        </nav>
      </header>
    );
  return (
    <header className="plain-header">
      <nav
        aria-label="Main navigation"
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <Link
          href="/"
          className="plain-brand"
          aria-label="Sean O’Connor, home"
          aria-current={pathname === "/" ? "page" : undefined}
          onClick={() => setOpen(false)}
        >
          <span aria-hidden="true" className="interlock" />
          Sean O’Connor
        </Link>
        <button
          type="button"
          ref={toggle}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-links"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
          {open ? (
            <X size={19} aria-hidden="true" />
          ) : (
            <Menu size={19} aria-hidden="true" />
          )}
        </button>
        <ul id="site-links" ref={links}>
          {pages.map(({ href, label, accessibleLabel }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                aria-label={accessibleLabel}
                aria-current={
                  pathname === href || pathname.startsWith(href + "/")
                    ? "page"
                    : undefined
                }
              >
                {label}
                <span className="nav-underline" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
