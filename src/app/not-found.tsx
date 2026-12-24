import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <p className="text-[12px] uppercase tracking-[0.2em] text-accent">404</p>
      <h1 className="display mt-3 text-4xl">This orbit is empty.</h1>
      <p className="mt-4 text-ink-soft">The page is not part of the v1.0 site.</p>
      <Link href="/" className="mt-8 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-medium text-bg">
        Back to Orbit
      </Link>
    </div>
  );
}
