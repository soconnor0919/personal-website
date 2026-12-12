"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { siteGroups } from "~/lib/site-navigation";

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="site-rail">
      <nav aria-label="Site directory">
        {siteGroups.map((group) => (
          <div className="rail-group" key={group.label}>
            <p>{group.label}</p>
            {group.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href + "/"))
                    ? "page"
                    : undefined
                }
              >
                {item.label}
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        ))}
      </nav>
      <div className="rail-elsewhere">
        <a href="https://hadlock.tech">
          Hadlock Technologies <ArrowUpRight size={13} />
        </a>
        <a href="https://github.com/soconnor0919">
          GitHub <ArrowUpRight size={13} />
        </a>
        <a href="https://linkedin.com/in/bu-soconnor">
          LinkedIn <ArrowUpRight size={13} />
        </a>
        <a href="mailto:sean@soconnor.dev">
          Say hello <ArrowUpRight size={13} />
        </a>
      </div>
    </aside>
  );
}
