"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, ListMusic, PlusCircle } from "lucide-react";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/add", label: "Add Concert", icon: PlusCircle },
  { href: "/concerts", label: "My Concerts", icon: ListMusic },
];

export function AppNav() {
  const pathname = usePathname();

  return (
    <>
      <nav className="hidden md:flex md:gap-1">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`btn btn-ghost btn-sm gap-2 ${
              pathname === href ? "btn-active" : ""
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden />
            {label}
          </Link>
        ))}
      </nav>

      <nav className="btm-nav btm-nav-md border-t border-base-300 bg-base-100 md:hidden fixed bottom-0 left-0 right-0 z-50">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={pathname === href ? "active text-primary" : ""}
          >
            <Icon className="h-5 w-5" aria-hidden />
            <span className="btm-nav-label text-xs">{label.split(" ")[0]}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
