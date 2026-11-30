"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useWatchlist } from "@/lib/watchlist";

const links = [
  { href: "/", label: "Browse" },
  { href: "/watchlist", label: "My Watchlist" },
];

export default function Navbar() {
  // usePathname tells us which page we're on, so we can highlight its link
  const pathname = usePathname();
  const { items, ready } = useWatchlist();

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-page/90 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="text-lg font-bold">
          Watch<span className="text-brand">Nest</span>
        </Link>

        <ul className="flex items-center gap-6 text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={pathname === link.href ? "text-brand" : "text-muted hover:text-white"}
              >
                {link.label}
              </Link>
            </li>
          ))}
          {/* Show the badge only after the watchlist has loaded from localStorage */}
          {ready && items.length > 0 && (
            <li className="-ml-4 rounded-full bg-brand px-1.5 text-xs font-bold text-black">
              {items.length}
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}
