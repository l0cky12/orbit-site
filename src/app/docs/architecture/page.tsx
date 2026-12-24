import Link from "next/link";
import { CodeBlock } from "@/components/code-block";
import { DocsHeader } from "@/components/docs-header";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/docs/architecture",
  title: "Architecture",
  description: "How the Orbit desktop app, the local agentd daemon, model providers, and tools fit together.",
});

export default function ArchitecturePage() {
  return (
    <>
      <DocsHeader eyebrow="Concepts" title="Architecture">
        Orbit separates the window from the work. The window is a Tauri app. The work happens in <code>agentd</code>, a
        daemon on the same computer.
      </DocsHeader>

      <div className="prose-orbit mt-10">
        <CodeBlock label="How the parts connect">{`React interface
    │  Tauri commands and channels
Desktop app (windows, tray, shortcuts)      agentctl
    │                                          │
    └──── HTTP and events on 127.0.0.1 ────────┘
                        │
                     agentd
                        ├── providers: API keys, Claude Code, Codex, Ollama
                        ├── tools: workspace files, commands, MCP servers
                        ├── memory, skills, routines
                        └── SQLite: conversations, approvals, schedules`}</CodeBlock>

        <h2 id="desktop-app">The desktop app</h2>
        <p>
          The app owns the windows, the tray icon, notifications, and the shortcuts. It uses an <code>agentd</code> that
          is already running, or starts one and stops it when you quit. The app sends the daemon token with each request.
          The page inside the window never gets it.
        </p>
        <p>
          Each window has only the commands it needs. The Quick Chat window can send a message and answer an approval, but
          it cannot change settings or delete a Bot.
        </p>

        <h2 id="agentd">The daemon</h2>
        <p>
          <code>agentd</code> is a normal process that runs as your user and listens on loopback. It stores conversations
          in SQLite. After a crash it continues the open turns when it starts again, and it does not repeat a write or a
          command that had already started.
        </p>
        <p>
          File tools stay inside one workspace folder. Commands run in a sandbox. If the sandbox cannot start,{" "}
          <code>agentd</code> does not offer <code>run_command</code>.
        </p>

        <h2 id="agentctl">The command line</h2>
        <p>
          <code>agentctl</code> uses the same HTTP API as the app. It can start a chat, answer an approval, and manage
          memories, skills, and routines.
        </p>
        <CodeBlock>{`session=$(agentctl new)
agentctl send "$session" 'What files are in the workspace?'
agentctl approvals`}</CodeBlock>

        <h2 id="providers">Model providers</h2>
        <p>
          <code>agentd</code> can call Anthropic, OpenAI, xAI, Gemini, OpenRouter, Ollama, and other servers with an
          OpenAI-compatible API.
        </p>
        <p>
          It can also use a Claude or ChatGPT subscription through the installed <code>claude</code> or{" "}
          <code>codex</code> program. That program keeps its own login. <code>agentd</code> runs it with its own tools
          turned off, so every tool call still goes through <code>agentd</code> and its approvals.
        </p>

        <h2 id="connectors">Connectors</h2>
        <p>
          A connector adds the tools of an MCP server. You add one in <strong>Settings</strong>, under{" "}
          <strong>Connectors</strong>. There are presets for GitHub and Google Workspace.
        </p>

        <h2 id="routines">Routines</h2>
        <p>
          A routine sends a prompt on a cron schedule or an interval. Only one run of a routine is active at a time. If
          the daemon was off for several runs, it starts only the latest one.
        </p>
        <CodeBlock>{`agentctl cron add '0 9 * * 5' 'Write the weekly report.'
agentctl cron list`}</CodeBlock>

        <h2 id="iphone">iPhone app</h2>
        <p>
          An iPhone app is in development in <a href={site.iphonePullRequest}>pull request 57</a>. It is not part of Orbit
          yet.
        </p>

        <h2 id="no-docker">Why there is no Docker</h2>
        <p>
          Orbit has no container image and no virtual machine. It relies on your user account, the loopback address, file
          permissions, the workspace folder, and the command sandbox. The <Link href="/docs/security">security page</Link>{" "}
          lists what those do not cover.
        </p>
      </div>
    </>
  );
}
