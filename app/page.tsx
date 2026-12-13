import HookGrid from "@/components/HookGrid";
import { hooks } from "@/lib/hooks";

const linkStyles = "underline underline-offset-4 hover:text-foreground";

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-4 py-10 font-sans sm:px-6 lg:px-8">
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold tracking-tight">HookHub</h1>
        <p className="text-lg">Discover open source hooks for Claude Code.</p>
        <p className="max-w-2xl text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          Hooks are commands, HTTP endpoints or prompts that Claude Code runs at
          fixed points in its lifecycle.{" "}
          <a href="https://code.claude.com/docs/en/hooks" className={linkStyles}>
            Read the hooks documentation
          </a>
          .
        </p>
      </header>

      <main className="flex-1">
        <HookGrid hooks={hooks} />
      </main>

      <footer className="flex flex-col gap-1 border-t border-zinc-200 pt-6 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
        <p>Listed hooks belong to their authors.</p>
        <p>
          <a
            href="https://github.com/DmitriyReznikov/hookhub"
            className={linkStyles}
          >
            HookHub on GitHub
          </a>
        </p>
      </footer>
    </div>
  );
}
