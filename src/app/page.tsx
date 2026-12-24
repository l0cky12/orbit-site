import Link from "next/link";

const features = [
  {
    title: "Multi-provider models",
    body: "Use Anthropic, OpenAI, xAI, Gemini, OpenRouter, Ollama, or a Claude Code / Codex subscription. Switch models in the composer without restarting the daemon.",
  },
  {
    title: "Durable memory",
    body: "Facts a Bot should keep live in agentd, not in a browser tab. Saving a memory asks first, and later sessions can recall it.",
  },
  {
    title: "Reusable skills",
    body: "Package a workflow as a skill: instructions, tools, and guardrails a Bot can load again. Skills stay on disk with the rest of your Orbit home.",
  },
  {
    title: "Routines",
    body: "Schedule work on cron or an interval. Routines still stop for approval, keep a run history, and can run while the window is closed if agentd is a service.",
  },
  {
    title: "iPhone companion",
    body: "Pair the unsigned iOS app to approve a call, skim a thread, or check a routine from your pocket. The daemon stays on the computer.",
  },
  {
    title: "Approvals by default",
    body: "Reads can proceed. Writes, commands, memories, and untrusted MCP tools wait for a card that shows the whole call.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pt-24">
        <div>
          <p className="text-[12px] uppercase tracking-[0.22em] text-accent">Orbit v1.0 · local-first agents</p>
          <h1 className="display mt-5 max-w-xl text-5xl leading-[1.05] tracking-tight sm:text-6xl">
            Your agents live on this machine.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-ink-soft">
            A native Tauri desktop shell talks to <span className="text-ink">agentd</span>, a local daemon. No Docker, no
            hosted workspace. Bring CLI or API models, keep memory, load skills, and run routines under your approvals.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/docs/install"
              className="rounded-full bg-ink px-5 py-3 text-sm font-medium text-bg transition hover:opacity-90"
            >
              Install Orbit
            </Link>
            <Link
              href="/docs/architecture"
              className="rounded-full border border-line bg-glass px-5 py-3 text-sm font-medium text-ink transition hover:border-accent/40"
            >
              See the architecture
            </Link>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-1 gap-3 text-sm sm:grid-cols-3 sm:gap-4">
            {[
              ["Daemon", "127.0.0.1"],
              ["Runtime", "No Docker"],
              ["Secrets", "OS keychain"],
            ].map(([label, value]) => (
              <div key={label} className="glass rounded-2xl px-3 py-3">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-ink-faint">{label}</dt>
                <dd className="mt-1 font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[460px] overflow-hidden px-4 py-10 sm:px-8 sm:py-14">
          <div className="pointer-events-none absolute inset-0">
            <div className="orbit-ring" />
            <div className="orbit-ring" />
            <div className="orbit-ring" />
          </div>
          <div className="glass-strong relative rounded-[28px] p-4 sm:p-5">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <div>
                <p className="text-xs text-ink-faint">Orbit · Quill</p>
                <p className="text-sm font-medium">Workspace ready</p>
              </div>
              <span className="rounded-full bg-ok/15 px-2 py-1 text-[11px] text-ok">agentd live</span>
            </div>
            <div className="mt-4 space-y-3 text-sm">
              <div className="max-w-[92%] rounded-2xl rounded-tl-md bg-ink/5 px-3 py-2 text-ink-soft">
                Summarize the notes in /workspace and draft a skill for weekly review.
              </div>
              <div className="ml-auto max-w-[92%] rounded-2xl rounded-tr-md bg-accent/15 px-3 py-2">
                I can read the notes now. Saving a skill and writing the draft need your approval.
              </div>
              <div className="rounded-2xl border border-accent-2/30 bg-accent-2/10 px-3 py-3">
                <p className="text-[11px] uppercase tracking-[0.16em] text-accent-2">Approval</p>
                <p className="mt-1 font-medium">write_file · skills/weekly-review/SKILL.md</p>
                <div className="mt-3 flex gap-2">
                  <span className="rounded-full bg-ink px-3 py-1 text-xs text-bg">Allow</span>
                  <span className="rounded-full border border-line px-3 py-1 text-xs">Deny</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <div className="glass rounded-[32px] p-8 sm:p-10">
          <p className="text-[12px] uppercase tracking-[0.2em] text-accent">Architecture</p>
          <h2 className="display mt-3 max-w-2xl text-3xl sm:text-4xl">Three surfaces. One local daemon.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                k: "Tauri shell",
                v: "Native windows, tray, shortcuts, and the React interface. The page never holds the daemon token.",
              },
              {
                k: "agentd",
                v: "SQLite conversations, model calls, tools, memory, skills, and routines. A normal process on loopback.",
              },
              {
                k: "Companions",
                v: "agentctl on the CLI and the iPhone app for approvals. Both speak to the same daemon, never around it.",
              },
            ].map((item) => (
              <div key={item.k} className="rounded-3xl border border-line bg-bg/40 p-5">
                <h3 className="font-medium">{item.k}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{item.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[12px] uppercase tracking-[0.2em] text-accent">v1.0</p>
            <h2 className="display mt-3 text-3xl sm:text-4xl">Built for work that stays yours.</h2>
          </div>
          <Link href="/docs" className="text-sm text-accent underline-offset-4 hover:underline">
            Read the docs
          </Link>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="glass rounded-3xl p-6">
              <h3 className="text-lg font-medium">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-ink-soft">{feature.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <div className="glass-strong overflow-hidden rounded-[32px] px-8 py-12 sm:px-12">
          <h2 className="display max-w-2xl text-3xl sm:text-4xl">Install the shell. Start the daemon. Keep the keys.</h2>
          <p className="mt-4 max-w-2xl text-ink-soft">
            Linux packages, macOS, Windows, and the iPhone companion are covered in the quickstart. First chat takes a
            provider key or a signed-in CLI, then a message.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/docs/install" className="rounded-full bg-ink px-5 py-3 text-sm font-medium text-bg">
              Open the install guide
            </Link>
            <Link href="/docs/security" className="rounded-full border border-line px-5 py-3 text-sm font-medium">
              Read the security model
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
