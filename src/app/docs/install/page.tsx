import { CodeBlock } from "@/components/code-block";
import { DocsHeader } from "@/components/docs-header";
import { InstallGuide } from "@/components/install-guide";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/docs/install",
  title: "Install and quickstart",
  description:
    "Build and install Orbit on Arch Linux today, see the packages planned for v1.0, and start your first chat.",
});

export default function InstallPage() {
  return (
    <>
      <DocsHeader eyebrow="Start" title="Install and quickstart">
        Orbit v{site.version} is not released yet. On Arch Linux you can build the package from source today. You do not
        need Docker or a virtual machine.
      </DocsHeader>

      <div className="prose-orbit mt-10">
        <h2 id="before-you-begin">Before you begin</h2>
        <ul>
          <li>Use 64-bit x86 Linux.</li>
          <li>
            Choose a model. You can use an API key, a signed-in Claude Code or Codex, or a local model in Ollama.
          </li>
          <li>Bots need bubblewrap to run commands. The other tools work without it.</li>
        </ul>
        <h2 id="install">Choose your platform</h2>
      </div>
      <div className="mt-5">
        <InstallGuide />
      </div>

      <div className="prose-orbit mt-14">
        <h2 id="check-download">Check a download</h2>
        <p>
          When v{site.version} is out, download <code>SHA256SUMS</code> and its signature from the same release. The
          release notes will name the key and the command that checks the signature. Then check the package.
        </p>
        <CodeBlock>{`sha256sum --check --ignore-missing SHA256SUMS`}</CodeBlock>
        <p>
          Install the package only if this prints <code>OK</code>.
        </p>

        <h2 id="first-chat">Start a first chat</h2>
        <ol>
          <li>
            Open Orbit from the application menu, or run <code>orbit</code>. It starts <code>agentd</code> for you.
          </li>
          <li>
            Press <strong>Ctrl+,</strong> and open <strong>Providers</strong>.
          </li>
          <li>
            For Claude Code or Codex, select <strong>Sign in</strong>. For an Anthropic key, select{" "}
            <strong>Set up</strong>, paste the key, and select <strong>Save key</strong>.
          </li>
          <li>
            For Claude Code or Codex, pick one of its models in the message field.
          </li>
          <li>
            Type a message and press <strong>Enter</strong>.
          </li>
          <li>
            If the Bot wants to write a file or run a command, read the card. Then select <strong>Allow</strong> or{" "}
            <strong>Deny</strong>.
          </li>
        </ol>

        <h2 id="other-providers">Use another provider</h2>
        <p>
          For OpenAI, xAI, Gemini, or OpenRouter, save the key under <strong>Providers</strong>. Ollama needs no key.
          Then set the provider and the model in <code>~/.agentd/config.json</code>.
        </p>
        <CodeBlock label="~/.agentd/config.json">{`{
  "provider": { "kind": "ollama", "model": "<model>" }
}`}</CodeBlock>
        <p>
          The other names are <code>openai</code>, <code>xai</code>, <code>gemini</code>, and <code>openrouter</code>.
          Quit Orbit from the tray icon and open it again.
        </p>

        <h2 id="run-as-a-service">Keep agentd running</h2>
        <p>
          Orbit stops the <code>agentd</code> that it started when you quit. Routines run while Orbit is closed only if{" "}
          <code>agentd</code> is a service. The Arch package includes one, and the <code>.deb</code> will too. Quit Orbit
          first, then start the service.
        </p>
        <CodeBlock>{`systemctl --user enable --now agentd
systemctl --user status agentd`}</CodeBlock>
        <p>The service starts when you log in and stops when you log out.</p>

        <h2 id="your-data">Where your data is</h2>
        <ul>
          <li>
            <code>~/.agentd</code> has your conversations, memories, routines, API keys, skills, and the default
            workspace.
          </li>
          <li>
            <code>~/.local/share/io.github.l0cky12.Orbit</code> has your Bots, the settings, and the{" "}
            <code>agentd</code> log.
          </li>
        </ul>
        <p>Removing the package does not delete either folder.</p>
      </div>
    </>
  );
}
