"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  CalendarRange,
  ListMusic,
  PlusCircle,
} from "lucide-react";

const links = [
  { href: "/dashboard", label: "Dashboard", short: "Stats", icon: BarChart3 },
  { href: "/year-review", label: "Year Review", short: "Year", icon: CalendarRange },
  { href: "/add", label: "Add Concert", short: "Add", icon: PlusCircle },
  { href: "/concerts", label: "My Concerts", short: "Shows", icon: ListMusic },
];

function isActive(pathname: string, href: string) {
  if (href === "/concerts") {
    return pathname === "/concerts" || pathname.startsWith("/concerts/");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Desktop / tablet links — shown in the header (sm and up) */
export function AppNavDesktop() {
  const pathname = usePathname();

  return (
    <ul className="menu menu-horizontal hidden gap-0 px-0 sm:flex">
      {links.map(({ href, label, icon: Icon }) => (
        <li key={href}>
          <Link
            href={href}
            className={isActive(pathname, href) ? "active" : ""}
          >
            <Icon className="h-4 w-4" aria-hidden />
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Phone links — fixed bar at the bottom */
export function AppNavMobile() {
  const pathname = usePathname();

  return (
    <nav
      className="btm-nav btm-nav-md fixed bottom-0 left-0 right-0 z-50 border-t border-base-300 bg-base-100 sm:hidden"
      aria-label="Main navigation"
    >
      {links.map(({ href, short, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className={isActive(pathname, href) ? "active text-primary" : ""}
        >
          <Icon className="h-5 w-5" aria-hidden />
          <span className="btm-nav-label text-[10px]">{short}</span>
        </Link>
      ))}
    </nav>
  );
}
