"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { docsNav } from "@/lib/site";

export function DocsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <p className="mb-4 text-[11px] uppercase tracking-[0.18em] text-ink-faint">Documentation</p>
        <nav className="space-y-6">
          {docsNav.map((group) => (
            <div key={group.title}>
              <p className="mb-2 text-xs font-medium text-ink">{group.title}</p>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`block rounded-xl px-3 py-2 text-sm transition ${
                          active ? "bg-glass-strong text-ink" : "text-ink-soft hover:bg-glass hover:text-ink"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
      <article className="min-w-0">{children}</article>
    </div>
  );
}
