"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { docsNav } from "@/lib/site";

export function DocsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14 lg:py-14">
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <nav aria-label="Documentation" className="flex flex-wrap gap-2 lg:flex-col lg:gap-7">
          {docsNav.map((group) => (
            <div key={group.title} className="contents lg:block">
              <p className="mb-2 hidden px-3 text-xs font-medium text-ink-faint lg:block">{group.title}</p>
              <ul className="contents lg:block lg:space-y-1">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="block rounded-full border border-line px-3.5 py-1.5 text-sm text-ink-soft transition hover:bg-glass hover:text-ink aria-[current=page]:border-accent/40 aria-[current=page]:bg-glass-strong aria-[current=page]:text-ink lg:rounded-xl lg:border-transparent lg:px-3 lg:py-2"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
      <article className="min-w-0">{children}</article>
    </div>
  );
}
