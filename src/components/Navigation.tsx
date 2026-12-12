"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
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
        <ul id="site-links">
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
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
