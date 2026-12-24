export function CodeBlock({
  children,
  label,
}: {
  children: string;
  label?: string;
}) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-code-bg text-code-ink">
      {label ? (
        <figcaption className="border-b border-white/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">
          {label}
        </figcaption>
      ) : null}
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6">
        <code>{children}</code>
      </pre>
    </figure>
  );
}
