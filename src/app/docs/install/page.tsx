import type { Metadata } from "next";
import { InstallGuide } from "@/components/install-guide";
import { CodeBlock } from "@/components/code-block";

export const metadata: Metadata = {
  title: "Install & Quickstart",
  description:
    "Install Orbit on Linux, macOS, Windows, and sideload the unsigned iPhone IPA, then start your first chat.",
};

export default function InstallPage() {
  return (
    <div>
      <p className="text-[12px] uppercase tracking-[0.2em] text-accent">Start</p>
      <h1 className="display mt-3 text-4xl tracking-tight">Install & Quickstart</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-soft">
        Orbit installs as a native app. The package includes the desktop shell and the <code>agentd</code> daemon. You do
        not install Docker, a VM, or a separate database.
      </p>

      <div className="prose-orbit mt-8">
        <h2>Before you begin</h2>
        <ul>
          <li>64-bit desktop: Linux x86_64, macOS, or Windows.</li>
          <li>A model: an API key, or Claude Code / Codex already signed in.</li>
          <li>
            On Linux, bubblewrap if you want Bots to run commands. File tools still work without it.
          </li>
        </ul>
        <p>
          Download artifacts from the{" "}
          <a href="https://github.com/l0cky12/grok-bot-clone/releases">v1.0 release page</a>. Check the signed{" "}
          <code>SHA256SUMS</code> file before you install.
        </p>
      </div>

      <div className="mt-10">
        <InstallGuide />
      </div>

      <div className="prose-orbit mt-12">
        <h2>First chat</h2>
        <ol>
          <li>Open Orbit. It starts <code>agentd</code> if nothing is listening on loopback.</li>
          <li>
            Open Settings → Providers. Save an API key, or sign in to Claude Code or Codex. Keys are stored in the OS
            keychain.
          </li>
          <li>Pick a model in the composer, type a message, and press Enter.</li>
          <li>If the Bot wants to write a file or run a command, read the approval card, then Allow or Deny.</li>
        </ol>

        <h2>Keep agentd running</h2>
        <p>
          Routines continue while the window is closed only if the daemon stays up. On Linux you can use a user service:
        </p>
      </div>
      <div className="mt-4">
        <CodeBlock label="Linux user service">{`systemctl --user enable --now agentd
systemctl --user status agentd`}</CodeBlock>
      </div>
      <div className="prose-orbit mt-6">
        <p>
          Data lives in the Orbit home on that computer: conversations, memories, skills, routines, and the default
          workspace. Removing the app does not delete that folder.
        </p>
      </div>
    </div>
  );
}
