import { CodeBlock } from "@/components/code-block";
import { DocsHeader } from "@/components/docs-header";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/docs/skills",
  title: "Skills and memory",
  description: "How Orbit saves facts as memory, how a Bot loads a skill, and how to write a SKILL.md file.",
});

export default function SkillsPage() {
  return (
    <>
      <DocsHeader eyebrow="Concepts" title="Skills and memory">
        A memory is a fact that every session gets. A skill is a workflow that a Bot loads when a task needs it.{" "}
        <code>agentd</code> keeps both on your computer.
      </DocsHeader>

      <div className="prose-orbit mt-10">
        <h2 id="memory">Memory</h2>
        <p>
          When a Bot wants to keep a fact, such as your preferred editor, it asks to save it. The approval card shows the
          exact text. After you allow it, every session starts with that fact. A fact has up to 500 characters.
        </p>
        <p>You can list the saved facts and delete one from a terminal.</p>
        <CodeBlock>{`agentctl memory list
agentctl memory remove <id>`}</CodeBlock>

        <h2 id="skills">Skills</h2>
        <p>
          A skill is a folder in <code>~/.agentd/skills</code> with a <code>SKILL.md</code> file. The folder name is the
          slug of the skill. It uses lowercase letters, digits, and single hyphens.
        </p>
        <CodeBlock label="~/.agentd/skills/weekly-report/SKILL.md">{`---
name: Weekly report
description: Use to write the Friday report from the work of the week.
---

1. Read \`notes/week.md\`.
2. Write three sections: done, next, and blocked.`}</CodeBlock>
        <p>
          A session starts with the slug, name, and description of each skill. The Bot reads the instructions when a task
          matches the description, so write the description as a reason to use the skill.
        </p>
        <p>
          The folder can also have helper files, such as templates. The Bot can read them, but Orbit does not follow
          symbolic links there.
        </p>

        <h2 id="edit-skills">Add or change a skill</h2>
        <p>
          Open <strong>Settings</strong>, then <strong>Skills</strong>. You can also edit the file yourself, or use{" "}
          <code>agentctl</code>.
        </p>
        <CodeBlock>{`agentctl skill list
agentctl skill save weekly-report ./SKILL.md
agentctl skill remove weekly-report`}</CodeBlock>
        <p>A Bot can write a skill too. Saving or deleting one needs your approval.</p>

        <h2 id="limits">What a skill cannot do</h2>
        <ul>
          <li>A skill cannot approve a call. Each write and each command in it still asks you.</li>
          <li>A skill cannot give a Bot a tool that it does not already have.</li>
          <li>
            A skill can still mislead a Bot. Read a skill from someone else before you save it, and never put a key in
            one.
          </li>
        </ul>

        <h2 id="routines">Use a skill in a routine</h2>
        <p>
          Name the skill in the prompt of a routine, for example to write the weekly report every Friday. The run waits
          when it needs your approval. You can find it in the <strong>Routines</strong> window.
        </p>
      </div>
    </>
  );
}
