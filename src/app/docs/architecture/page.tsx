import type { Metadata } from "next";
import { CodeBlock } from "@/components/code-block";

export const metadata: Metadata = {
  title: "Architecture",
  description: "How Orbit’s Tauri shell, local agentd daemon, providers, memory, skills, and companions work together.",
};

export default function ArchitecturePage() {
  return (
    <div>
      <p className="text-[12px] uppercase tracking-[0.2em] text-accent">Concepts</p>
      <h1 className="display mt-3 text-4xl tracking-tight">Architecture</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-soft">
        Orbit splits the window from the worker. The native shell is a Tauri app. The worker is <code>agentd</code>, a
        local daemon. Nothing in that path requires Docker.
      </p>

      <div className="mt-8">
        <CodeBlock label="Process layout">{`React interface
    │  Tauri commands and channels
Native shell (windows, tray, shortcuts, keychain)
    │  HTTP + server-sent events on 127.0.0.1
agentd
    ├── providers: API keys and CLI subscriptions
    ├── tools: workspace files, sandboxed commands, MCP
    ├── memory, skills, routines
    └── SQLite: sessions, approvals, schedules`}</CodeBlock>
      </div>

      <div className="prose-orbit mt-8">
        <h2>The desktop shell</h2>
        <p>
          The shell owns windows, the tray, notifications, and the global Quick Chat shortcut. It reads the daemon
          endpoint and token from the Orbit home, then starts <code>agentd</code> if nothing healthy answers. The web
          view never receives that token. Each window gets only the commands it needs: Quick Chat can send a message and
          answer an approval, and it cannot rewrite settings.
        </p>

        <h2>The local daemon</h2>
        <p>
          <code>agentd</code> is a normal process. It listens on loopback, stores conversations in SQLite, and continues
          an open turn after a crash without repeating a write that already started. <code>agentctl</code> is the
          command-line client for the same API.
        </p>
        <p>
          Tools that touch the workspace are confined to one folder. Commands run in a sandbox when the platform can
          provide one. If the sandbox cannot start, the daemon withholds <code>run_command</code> instead of running it
          unsandboxed.
        </p>

        <h2>Providers</h2>
        <p>
          A turn can use a hosted API or a local model. Supported services include Anthropic, OpenAI, xAI, Gemini,
          OpenRouter, Ollama, and OpenAI-compatible servers. Claude Code and Codex subscriptions work through the
          installed CLI: the program keeps its own login, Orbit runs it with its own tools turned off, and{" "}
          <code>agentd</code> still applies approvals to every tool call.
        </p>

        <h2>Memory, skills, and routines</h2>
        <p>
          Durable memory is a fact store the daemon owns. A Bot proposes a memory; you approve it; later sessions can
          recall it. Skills are reusable instruction packs on disk. Routines wake a Bot on cron or an interval, keep a
          run history, and still stop for gated actions.
        </p>

        <h2>iPhone companion</h2>
        <p>
          The companion is a remote control for the same daemon. Pairing uses a short-lived code from the desktop. The
          phone can read threads and answer approvals. It does not host models, store the keychain, or open a public
          port on the computer.
        </p>

        <h2>Zero Docker</h2>
        <p>
          Orbit does not ship a container image as the runtime. Isolation comes from the OS user, loopback binding, file
          permissions, the workspace boundary, and the command sandbox. That keeps install to a native package and a
          first launch.
        </p>
      </div>
    </div>
  );
}
