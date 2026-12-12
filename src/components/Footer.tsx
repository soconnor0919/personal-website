"use client";

import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();
  if (
    pathname === "/directions" ||
    pathname.startsWith("/directions/") ||
    pathname === "/coffee" ||
    pathname === "/ascii" ||
    pathname.startsWith("/ascii/")
  )
    return null;
  return (
    <footer className="plain-footer" id="contact">
      <nav aria-label="Contact links">
        <ul className="plain-footer-links">
          <li>
            <a href="mailto:sean@soconnor.dev">Email</a>
          </li>
          <li>
            <a href="https://github.com/soconnor0919">GitHub</a>
          </li>
          <li>
            <a href="https://linkedin.com/in/bu-soconnor">LinkedIn</a>
          </li>
        </ul>
      </nav>
      <p className="plain-copyright">
        © {new Date().getFullYear()} Sean O’Connor
      </p>
    </footer>
  );
}
