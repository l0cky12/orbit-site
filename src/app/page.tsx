import Link from "next/link";
import { LinkButton } from "@/components/link-button";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({ path: "/" });

const facts = [
  ["Daemon", "127.0.0.1"],
  ["Runtime", "No Docker"],
  ["Writes", "Ask first"],
];

const parts = [
  {
    title: "Desktop app",
    body: "Tauri windows, a tray icon, and a React interface. The page inside the window never gets the daemon token.",
  },
  {
    title: "agentd",
    body: "The daemon. It keeps conversations in SQLite, calls the model, and runs tools and routines. It listens on loopback only.",
  },
  {
    title: "agentctl",
    body: "The command-line client. Start a chat, answer an approval, or add a routine from a terminal.",
  },
];

const features = [
  {
    title: "Your choice of model",
    body: "Sign in with Claude Code or Codex, save an API key for Anthropic, OpenAI, xAI, Gemini, or OpenRouter, or run a local model in Ollama.",
  },
  {
    title: "Durable memory",
    body: "A Bot can ask to remember a fact. You approve the exact text, and every later session starts with it.",
  },
  {
    title: "Reusable skills",
    body: "Write a workflow once as a SKILL.md file. Bots see its name and description, and read the rest when a task matches.",
  },
  {
    title: "Routines",
    body: "Run a prompt on a cron schedule or an interval. A routine still stops for approval, and Orbit keeps a history of its runs.",
  },
  {
    title: "Approvals by default",
    body: "Reading files needs no approval. Writing a file, running a command, and saving a memory each wait for a card that shows the whole call.",
  },
  {
    title: "Sandboxed commands",
    body: "An approved command runs in bubblewrap without network access. It can change the workspace, and the rest of your home folder is hidden.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-x-clip">
        <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />
        <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-24">
          <div>
            <p className="eyebrow">Orbit v{site.version} · in development</p>
            <h1 className="display mt-5 max-w-xl text-5xl leading-[1.05] tracking-tight sm:text-6xl">
              Your agents live on this machine.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink-soft">
              Orbit is a desktop app for AI Bots on Linux. It talks to <span className="text-ink">agentd</span>, a daemon
              on the same computer that stores your conversations, calls the model you choose, and asks before it writes a
              file or runs a command.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/docs/install">Install Orbit</LinkButton>
              <LinkButton href="/docs/architecture" variant="secondary">
                See the architecture
              </LinkButton>
            </div>
            <p className="mt-5 max-w-xl text-sm leading-6 text-ink-soft">
              Version {site.version} is not released yet. On Arch Linux you can build and install the package today.
            </p>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-2 text-sm sm:gap-4">
              {facts.map(([label, value]) => (
                <div key={label} className="glass rounded-2xl px-3 py-3 sm:px-4">
                  <dt className="text-xs text-ink-faint">{label}</dt>
                  <dd className="mt-1 whitespace-nowrap font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <HeroChat />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="glass rounded-[32px] p-6 sm:p-10">
          <p className="eyebrow">Architecture</p>
          <h2 className="display mt-3 max-w-2xl text-3xl tracking-tight sm:text-4xl">Two clients, one local daemon.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {parts.map((part) => (
              <div key={part.title} className="rounded-3xl border border-line bg-bg/40 p-5 sm:p-6">
                <h3 className="font-medium">{part.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{part.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Features</p>
            <h2 className="display mt-3 text-3xl tracking-tight sm:text-4xl">Built for work that stays yours.</h2>
          </div>
          <Link href="/docs" className="text-link text-sm">
            Read the docs
          </Link>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="glass rounded-3xl p-6">
              <h3 className="text-lg font-medium">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-ink-soft">{feature.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <div className="glass-strong rounded-[32px] p-6 py-10 sm:p-12">
          <h2 className="display max-w-2xl text-3xl tracking-tight sm:text-4xl">Build it on Arch today.</h2>
          <p className="mt-4 max-w-2xl leading-7 text-ink-soft">
            The install guide covers the Arch package that works now, and the Debian package and AppImage planned for
            v{site.version}. For a first chat you need an API key, a signed-in Claude Code or Codex, or a local model in
            Ollama.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="/docs/install">Open the install guide</LinkButton>
            <LinkButton href="/docs/security" variant="secondary">
              Read the security model
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}

function HeroChat() {
  return (
    <div
      role="img"
      aria-label="An Orbit chat. You ask a Bot for a weekly review, and an approval card waits before it writes the file."
      className="relative mx-auto w-full max-w-[420px]"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[128%] -translate-x-1/2 -translate-y-1/2">
        <div className="orbit-ring" />
        <div className="orbit-ring" />
      </div>
      <div className="glass-strong relative rounded-[28px] p-4 sm:p-5">
        <div className="flex items-center justify-between border-b border-line pb-3">
          <div>
            <p className="text-xs text-ink-faint">Orbit</p>
            <p className="text-sm font-medium">Quill</p>
          </div>
          <span className="rounded-full bg-ok/15 px-2.5 py-1 text-[11px] text-ok">agentd running</span>
        </div>
        <div className="mt-4 space-y-3 text-sm leading-6">
          <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-md bg-accent/15 px-3.5 py-2">
            Read my notes and draft a weekly review.
          </p>
          <p className="w-fit max-w-[85%] rounded-2xl rounded-tl-md bg-ink/5 px-3.5 py-2 text-ink-soft">
            I read the notes. The draft is ready to save.
          </p>
          <div className="rounded-2xl border border-accent-2/30 bg-accent-2/10 p-3.5">
            <p className="text-xs font-medium text-accent-2">Needs your approval</p>
            <p className="mt-1 font-mono text-[13px]">write_file · weekly-review.md</p>
            <div className="mt-3 flex gap-2 text-xs">
              <span className="rounded-full border border-line px-3 py-1">Deny</span>
              <span className="rounded-full border border-transparent bg-ink px-3 py-1 text-bg">Allow</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
