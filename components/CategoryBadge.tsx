import type { HookCategory } from "@/lib/hooks";

// Full class strings, so Tailwind can detect them at build time.
const categoryStyles: Record<HookCategory, string> = {
  Security: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
  "Code Quality":
    "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300",
  Testing:
    "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300",
  Git: "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300",
  Notifications:
    "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300",
  Logging: "bg-zinc-200 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300",
  Context: "bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300",
  Workflow: "bg-pink-100 text-pink-800 dark:bg-pink-950 dark:text-pink-300",
};

export default function CategoryBadge({ category }: { category: HookCategory }) {
  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${categoryStyles[category]}`}
    >
      {category}
    </span>
  );
}
