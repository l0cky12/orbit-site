import type { Metadata } from "next";
import { LinkButton } from "@/components/link-button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center sm:py-32">
      <p className="eyebrow">404</p>
      <h1 className="display mt-3 text-4xl tracking-tight sm:text-5xl">This orbit is empty.</h1>
      <p className="mb-8 mt-5 text-lg text-ink-soft">There is no page at this address.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <LinkButton href="/">Back to Orbit</LinkButton>
        <LinkButton href="/docs" variant="secondary">
          Read the docs
        </LinkButton>
      </div>
    </div>
  );
}
