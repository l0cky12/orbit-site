import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Security",
  description:
    "Orbit security boundaries: local daemon, OS keychain storage, approvals, sandbox, and companion pairing.",
};

const rows = [
  ["Read or list workspace files", "Runs without a prompt"],
  ["Write a file", "Asks every time"],
  ["Run a command", "Asks every time"],
  ["Save a memory", "Asks every time"],
  ["Call an MCP tool", "Asks unless you marked it safe"],
  ["Use a stored secret", "Asks every time"],
];

export default function SecurityPage() {
  return (
    <div>
      <p className="text-[12px] uppercase tracking-[0.2em] text-accent">Concepts</p>
      <h1 className="display mt-3 text-4xl tracking-tight">Security</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-soft">
        Orbit assumes the model can be wrong, and that text in a file or a tool result can mislead it. The daemon
        decides what needs your approval. The model does not.
      </p>

      <div className="prose-orbit mt-8">
        <h2>Local daemon</h2>
        <p>
          <code>agentd</code> listens on <code>127.0.0.1</code> only. Every request needs a random token stored in a
          file only your user can read. The daemon refuses a request whose Host header is not its own address, which
          blocks a web page from reaching it through DNS tricks. The page inside the Orbit window never gets the token.
        </p>
        <p>
          Any program running as your user can read that token. Orbit does not protect you from other software in the
          same account.
        </p>

        <h2>OS keychain storage</h2>
        <p>
          Provider keys and companion secrets belong in the operating system keychain: Secret Service on Linux, Keychain
          on macOS, and Credential Manager on Windows. The database stores the name of the entry, not the secret. Logs
          never contain keys. The model sees a secret name; <code>agentd</code> fills in the value only when an approved
          tool runs, then redacts known secrets from output.
        </p>

        <h2>Approvals</h2>
      </div>

      <div className="mt-4 overflow-hidden rounded-3xl border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-glass text-ink-faint">
            <tr>
              <th className="px-4 py-3 font-medium">Action</th>
              <th className="px-4 py-3 font-medium">Rule</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([action, rule]) => (
              <tr key={action} className="border-t border-line">
                <td className="px-4 py-3 text-ink">{action}</td>
                <td className="px-4 py-3 text-ink-soft">{rule}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose-orbit mt-8">
        <p>
          The approval card shows the whole call, including invisible characters as codes. A decision counts once.
          Routines follow the same rules, so a scheduled run waits for you.
        </p>

        <h2>Sandbox and workspace</h2>
        <p>
          File tools refuse paths that leave the workspace. Commands run inside a sandbox that can change the workspace
          and a private temporary folder, and that cannot see the token, the keychain, or the database. If the sandbox
          cannot start, command tools stay off.
        </p>

        <h2>Companion boundary</h2>
        <p>
          The iPhone app pairs with a short-lived code. After pairing it can view threads and answer approvals. It does
          not receive provider keys, and it does not turn the desktop daemon into a public server.
        </p>

        <h2>What is not protected</h2>
        <ul>
          <li>An MCP server is a program you add. It runs as your user, outside the command sandbox.</li>
          <li>An approved command may use the network, including services on your own computer.</li>
          <li>The model service you choose receives the conversation it needs to answer.</li>
          <li>A kernel flaw can let a program leave a sandbox.</li>
        </ul>
        <p>Read a call before you allow it.</p>
      </div>
    </div>
  );
}
