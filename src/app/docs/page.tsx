import Link from "next/link";
import { DocsHeader } from "@/components/docs-header";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/docs",
  title: "Documentation",
  description: "Install Orbit, learn how the local daemon works, write skills, and read the security limits.",
});

const cards = [
  {
    href: "/docs/install",
    title: "Install and quickstart",
    body: "Build the Arch package, see what is planned for v1.0, and start a first chat.",
  },
  {
    href: "/docs/architecture",
    title: "Architecture",
    body: "How the desktop app, agentd, and the model providers fit together.",
  },
  {
    href: "/docs/skills",
    title: "Skills and memory",
    body: "Write a skill, save a fact, and see how a Bot loads both.",
  },
  {
    href: "/docs/security",
    title: "Security",
    body: "The local daemon, stored keys, approvals, the command sandbox, and their limits.",
  },
];

export default function DocsIndexPage() {
  return (
    <>
      <DocsHeader eyebrow="Docs" title="Orbit documentation">
        Orbit is a desktop app for AI Bots that run on your own Linux computer. The app is the window. The daemon,{" "}
        <code>agentd</code>, stores conversations, calls the model, and waits for your approval.
      </DocsHeader>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <Link key={card.href} href={card.href} className="glass rounded-3xl p-6 transition hover:border-accent/40">
            <h2 className="text-lg font-medium">{card.title}</h2>
            <p className="mt-2 text-sm leading-6 text-ink-soft">{card.body}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
