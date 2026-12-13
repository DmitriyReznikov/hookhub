import HookCard from "@/components/HookCard";
import type { Hook } from "@/lib/hooks";

export default function HookGrid({ hooks }: { hooks: Hook[] }) {
  if (hooks.length === 0) {
    return <p className="text-zinc-600 dark:text-zinc-400">No hooks yet.</p>;
  }

  const sorted = hooks.toSorted((a, b) => a.name.localeCompare(b.name, "en"));

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        {hooks.length} {hooks.length === 1 ? "hook" : "hooks"}
      </p>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {sorted.map((hook) => (
          <li key={hook.id} className="min-w-0">
            <HookCard hook={hook} />
          </li>
        ))}
      </ul>
    </div>
  );
}
