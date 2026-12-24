import { DocsHeader } from "@/components/docs-header";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/docs/security",
  title: "Security",
  description: "How Orbit protects the local daemon, your keys, and your files, and what it does not protect.",
});

const rules = [
  ["Read or list files in the workspace", "Runs without asking"],
  ["List or load a skill", "Runs without asking"],
  ["Write a file", "Asks every time"],
  ["Run a command", "Asks every time"],
  ["Save a memory", "Asks every time"],
  ["Save or delete a skill", "Asks every time"],
  ["Use a stored secret in a call", "Asks every time"],
  ["Call an MCP tool", "Asks unless you allow that tool"],
];

export default function SecurityPage() {
  return (
    <>
      <DocsHeader eyebrow="Concepts" title="Security">
        Orbit assumes that the model can be wrong, and that text in a file or a tool result can mislead it. The daemon
        decides which calls need your approval. The model does not.
      </DocsHeader>

      <div className="prose-orbit mt-10">
        <h2 id="daemon">The local daemon</h2>
        <p>
          <code>agentd</code> listens on <code>127.0.0.1</code> only. Every request needs a random token from{" "}
          <code>~/.agentd/token</code>, which only your user can read. The daemon also refuses a request with the wrong{" "}
          <code>Host</code> header, so a website cannot reach it through DNS rebinding.
        </p>

        <h2 id="keys">Keys and secrets</h2>
        <p>
          A key that you save in Orbit is in <code>~/.agentd/secrets.json</code>. Only your user can read the file, but it
          is <strong>not encrypted</strong>. Orbit does not use the system keychain yet. Claude Code and Codex keep their
          own logins, and Orbit never opens those files.
        </p>
        <p>
          The model sees the name of a secret, never its value. <code>agentd</code> fills in the value when you approve the
          call, and removes the secrets it knows from the output.
        </p>

        <h2 id="approvals">Approvals</h2>
        <div className="glass my-5 max-w-[44rem] overflow-hidden rounded-3xl">
          <table className="w-full text-left text-sm leading-6">
            <thead className="text-ink-faint">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium sm:px-6">
                  Action
                </th>
                <th scope="col" className="px-4 py-3 font-medium sm:px-6">
                  Rule
                </th>
              </tr>
            </thead>
            <tbody>
              {rules.map(([action, rule]) => (
                <tr key={action} className="border-t border-line">
                  <td className="px-4 py-3 text-ink sm:px-6">{action}</td>
                  <td className="px-4 py-3 sm:px-6">{rule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          The card shows the whole call. A decision counts once, for that call only. Routines follow the same rules, so a
          scheduled run waits for you.
        </p>
        <p>
          You can let one tool of a connector run without asking, but only if its server marks the tool as read-only. For
          a server that you add in <code>config.json</code>, you list such tools in <code>safeTools</code>.
        </p>

        <h2 id="sandbox">Workspace and sandbox</h2>
        <p>File tools refuse a path that leaves the workspace. Commands run in a bubblewrap sandbox with these limits.</p>
        <ul>
          <li>No network access.</li>
          <li>The workspace is the only folder of yours that a command can change. Your home folder is hidden.</li>
          <li>
            A command has its own <code>/tmp</code>, and system folders are read-only.
          </li>
          <li>A command can use up to half of the memory, no swap, and 1,024 tasks.</li>
        </ul>
        <p>
          If the sandbox cannot start, Bots do not get <code>run_command</code> at all.
        </p>

        <h2 id="not-protected">What Orbit does not protect</h2>
        <ul>
          <li>Another program in your user account can read the token and the keys.</li>
          <li>
            An MCP server runs as your user, outside the sandbox. A server from <code>config.json</code> starts in the
            workspace, so a file that a command leaves there can change what it does.
          </li>
          <li>
            The model service that you choose receives the conversation. With Ollama on the same computer, the
            conversation stays there.
          </li>
          <li>If a command changes a secret, for example by encoding it, Orbit cannot recognize it in the output.</li>
          <li>A flaw in the Linux kernel can let a command leave the sandbox.</li>
        </ul>

        <h2 id="report">Report a vulnerability</h2>
        <p>
          Use the <a href={site.security}>security page on GitHub</a>. Do not describe the problem in a public issue.
        </p>
      </div>
    </>
  );
}
