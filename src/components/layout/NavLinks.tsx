"use client";

import { primaryNavigation } from "@/constants/navigation";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav className="site-nav" aria-label="Primary">
      {primaryNavigation.map(({ label, href }) => {
        const active = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? (pathname === href ? "page" : "location") : undefined}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
