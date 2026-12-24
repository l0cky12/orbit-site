import type { Metadata } from "next";
import { CodeBlock } from "@/components/code-block";

export const metadata: Metadata = {
  title: "Skills & memory",
  description: "How Orbit stores durable memory and loads reusable skills for local agents.",
};

export default function SkillsPage() {
  return (
    <div>
      <p className="text-[12px] uppercase tracking-[0.2em] text-accent">Concepts</p>
      <h1 className="display mt-3 text-4xl tracking-tight">Skills & memory</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-soft">
        Memory is what a Bot should keep. A skill is a workflow it can load again. Both live with <code>agentd</code>,
        not in a hosted prompt library.
      </p>

      <div className="prose-orbit mt-8">
        <h2>Durable memory</h2>
        <p>
          When a Bot learns a fact worth keeping — a preferred editor, a project path, a standing constraint — it asks
          to save a memory. The approval card shows the exact text. After you allow it, later sessions can recall that
          fact even if the original chat is gone.
        </p>
        <ul>
          <li>Memories belong to the daemon home on this computer.</li>
          <li>Saving, changing, or deleting a memory is a gated action.</li>
          <li>
            <code>agentctl memory list</code> shows what is stored. You can remove a fact you no longer want.
          </li>
        </ul>

        <h2>What a skill is</h2>
        <p>
          A skill is a folder with a <code>SKILL.md</code> file and any supporting notes or scripts the workflow needs.
          The Bot reads the skill when the task matches, then follows those instructions with the same tools and
          approvals as any other turn.
        </p>
      </div>

      <div className="mt-6">
        <CodeBlock label="skills/weekly-review/SKILL.md">{`---
name: weekly-review
description: Summarize the workspace and list unfinished work.
---

# Weekly review

1. List files changed in the workspace this week.
2. Read notes that mention blockers.
3. Draft a short review. Do not write the file until the user allows it.
4. Offer to save one memory if a new standing preference appeared.`}</CodeBlock>
      </div>

      <div className="prose-orbit mt-8">
        <h2>Loading and reuse</h2>
        <p>
          Skills sit in the Orbit skills directory. A Bot can be pointed at a skill by name, or it can pick one when the
          description matches the request. Because the skill is a file, you can review it, copy it to another machine,
          or keep it in version control.
        </p>

        <h2>Boundaries</h2>
        <ul>
          <li>A skill cannot skip approvals. Instructions are not permission.</li>
          <li>A skill cannot read outside the workspace unless a tool you approved can.</li>
          <li>Treat a skill from someone else like any other program: read it before you enable it.</li>
          <li>Secrets stay in the OS keychain. A skill should name a provider, never paste a key.</li>
        </ul>

        <h2>Routines and skills together</h2>
        <p>
          A routine can start a turn that loads a skill — for example, the weekly review every Friday. The run still
          waits if the skill asks to write a file or run a command. History for that run stays in the Routines window.
        </p>
      </div>
    </div>
  );
}
