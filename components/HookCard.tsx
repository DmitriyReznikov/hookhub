import CategoryBadge from "@/components/CategoryBadge";
import type { Hook } from "@/lib/hooks";

export default function HookCard({ hook }: { hook: Hook }) {
  return (
    <article className="relative flex h-full flex-col items-start gap-3 rounded-xl border border-zinc-200 p-5 transition hover:border-zinc-400 hover:shadow-md has-focus-visible:ring-2 has-focus-visible:ring-foreground dark:border-zinc-800 dark:hover:border-zinc-600">
      <CategoryBadge category={hook.category} />
      <h2 className="text-lg font-semibold tracking-tight">{hook.name}</h2>
      <p className="line-clamp-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        {hook.description}
      </p>
      {/* The ::after overlay makes the whole card clickable with a single link. */}
      <a
        href={hook.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto pt-1 text-sm font-medium outline-none after:absolute after:inset-0 after:rounded-xl"
      >
        View <span className="sr-only">{hook.name} </span>on GitHub{" "}
        <span aria-hidden="true">→</span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </article>
  );
}
