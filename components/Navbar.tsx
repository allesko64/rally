"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Dashboard" },
  { href: "/events", label: "Events" },
];

export function Navbar() {
  const pathname = usePathname();
  const [upcomingCount, setUpcomingCount] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/upcoming-events")
      .then((res) => res.json())
      .then((data) => setUpcomingCount(data.count))
      .catch(() => setUpcomingCount(null));
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-subtle bg-background/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Wordmark */}
        <Link href="/" className="flex items-center gap-2.5 group" aria-label="Rally home">
          <div className="w-8 h-8 rounded-xl bg-accent-muted border border-accent/30 flex items-center justify-center transition-all duration-200 group-hover:bg-accent/20 group-hover:border-accent/50">
            <Zap className="w-4 h-4 text-accent" strokeWidth={2.5} />
          </div>
          <span className="text-xl font-bold tracking-tight text-text-primary">
            Rally
          </span>
        </Link>

        {/* Nav links */}
        <nav className="flex items-center gap-1" aria-label="Main navigation">
          {navLinks.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-accent-muted text-accent"
                    : "text-text-secondary hover:text-text-primary hover:bg-white/5"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}

          {/* Upcoming events count */}
          {upcomingCount !== null && (
            <Link
              href="/events"
              aria-label={`${upcomingCount} upcoming event${upcomingCount !== 1 ? "s" : ""} — view all events`}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                pathname === "/events"
                  ? "text-accent"
                  : "text-text-secondary hover:text-text-primary hover:bg-white/5"
              )}
            >
              <span
                className="inline-flex items-center justify-center min-w-[1.375rem] h-[1.375rem] rounded-full bg-accent text-background text-xs font-bold px-1.5 tabular-nums"
                aria-hidden="true"
              >
                {upcomingCount}
              </span>
              <span>Upcoming</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
