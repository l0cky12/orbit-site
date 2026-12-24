"use client";

import Link from "next/link";
import { useState } from "react";
import { nav, site } from "@/lib/site";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="relative grid h-8 w-8 place-items-center rounded-full border border-accent/40">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="absolute inset-1 rounded-full border border-accent/25" />
          </span>
          <span className="display text-xl tracking-tight">{site.name}</span>
          <span className="rounded-full border border-line px-2 py-0.5 text-[11px] uppercase tracking-[0.16em] text-ink-faint">
            v{site.version}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-ink-soft md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/docs/install"
            className="hidden rounded-full bg-ink px-4 py-2 text-sm font-medium text-bg transition hover:opacity-90 sm:inline-flex"
          >
            Install Orbit
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line md:hidden"
            aria-expanded={open}
            aria-label="Open menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">Menu</span>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-line px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="text-ink-soft">
                {item.label}
              </Link>
            ))}
            <Link
              href="/docs/install"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex w-fit rounded-full bg-ink px-4 py-2 font-medium text-bg"
            >
              Install Orbit
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
