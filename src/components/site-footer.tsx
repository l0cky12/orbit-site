import Link from "next/link";
import { nav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <p className="display text-2xl">{site.name}</p>
          <p className="mt-3 text-sm leading-6 text-ink-soft">
            A native desktop app, a local daemon, and the model you choose. Conversations are stored on your own
            computer.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-ink-soft">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-ink">
              {item.label}
            </Link>
          ))}
          <a href={site.repo} className="transition hover:text-ink">
            Source on GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
