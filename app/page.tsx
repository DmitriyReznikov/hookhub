import Link from "next/link";
import Rain from "@/components/Rain";
import { hooks } from "@/lib/hooks";

const REPO = "https://github.com/DmitriyReznikov/hookhub";

const events = [
  { name: "SessionStart", note: "load context" },
  { name: "UserPromptSubmit", note: "check the prompt" },
  { name: "PreToolUse", note: "block before it runs" },
  { name: "PostToolUse", note: "format after edits" },
  { name: "Stop", note: "notify when done" },
];

const steps = [
  {
    title: "Write a hook",
    body: "A shell command, HTTP endpoint or prompt that Claude Code runs at a fixed point in its lifecycle.",
  },
  {
    title: "Put it on GitHub",
    body: "Any public repository works. A hook inside a collection can deep-link to its folder.",
  },
  {
    title: "Open a pull request",
    body: "Add one entry to lib/hooks.ts: name, category, a short description and the repo URL.",
  },
];

const faqs = [
  {
    q: "What is a Claude Code hook?",
    a: "A shell command, HTTP endpoint or prompt that Claude Code runs automatically at a fixed point in its lifecycle, such as before a tool call or when a session ends. You configure hooks in your Claude Code settings files.",
  },
  {
    q: "Do I need an account to publish a hook?",
    a: "No. HookHub has no accounts. Host your hook in a public GitHub repository and open a pull request that adds one entry to lib/hooks.ts.",
  },
  {
    q: "Does HookHub install hooks for me?",
    a: "No. Every entry links to its GitHub repository, and you install the hook by following the instructions there.",
  },
  {
    q: "Is it safe to run the hooks listed here?",
    a: "Hooks run commands on your machine with your permissions. HookHub links to hooks but does not audit them, so read the source before you enable one.",
  },
  {
    q: "Who owns the listed hooks?",
    a: "Their authors. Each card links to the author's repository, where the license and maintenance status live.",
  },
  {
    q: "Which categories can I pick?",
    a: "Security, Code Quality, Testing, Git, Notifications, Logging, Context and Workflow. If none fits, choose Workflow.",
  },
];

const footerLink =
  "underline-offset-4 hover:text-sky-300 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300";

const btnPrimary =
  "inline-flex items-center justify-center rounded-lg bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_30px_-4px] shadow-sky-400/60 transition hover:bg-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300";
const btnGhost =
  "inline-flex items-center justify-center rounded-lg border border-slate-600 bg-slate-900/40 px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur transition hover:border-sky-400 hover:text-sky-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300";

export default function Home() {
  const categories = new Set(hooks.map((h) => h.category)).size;

  return (
    <div className="landing relative flex flex-1 flex-col overflow-hidden bg-slate-950 font-sans text-slate-100">
      <Rain />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between py-6">
          <span className="font-mono text-lg font-semibold tracking-tight">
            hook<span className="text-sky-400">hub</span>
          </span>
          <div className="flex items-center gap-5 text-sm text-slate-300">
            <Link href="/hooks" className="hover:text-sky-300">
              Browse
            </Link>
            <a href={REPO} className="hover:text-sky-300">
              GitHub
            </a>
          </div>
        </nav>

        <main className="flex flex-1 flex-col gap-24 pb-20">
          <section className="flex flex-col items-center gap-8 pt-16 text-center sm:pt-24">
            <p className="rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-xs text-sky-300">
              {hooks.length} hooks · {categories} categories · open source
            </p>
            <h1 className="max-w-3xl text-balance text-5xl font-semibold tracking-tight sm:text-7xl">
              Let your hooks{" "}
              <span className="bg-linear-to-r from-sky-300 to-indigo-400 bg-clip-text text-transparent">
                rain down
              </span>
            </h1>
            <p className="max-w-xl text-balance text-lg leading-8 text-slate-300">
              The home for Claude Code hooks. Publish yours, discover what the
              community built, and make every session a little safer and
              smoother.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/hooks" className={btnPrimary}>
                Browse hooks
              </Link>
              <a href="#publish" className={btnGhost}>
                Publish a hook
              </a>
            </div>
          </section>

          <section
            aria-label="Example hook configuration"
            className="mx-auto w-full max-w-2xl"
          >
            <div className="overflow-hidden rounded-xl border border-slate-700/80 bg-slate-900/70 shadow-2xl shadow-sky-950/50 backdrop-blur">
              <div className="flex items-center gap-2 border-b border-slate-700/80 px-4 py-3">
                <span className="size-3 rounded-full bg-slate-600" />
                <span className="size-3 rounded-full bg-slate-600" />
                <span className="size-3 rounded-full bg-slate-600" />
                <span className="ml-2 font-mono text-xs text-slate-400">
                  .claude/settings.json
                </span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-sm leading-6 text-slate-300">
                <code>
                  {`{
  "hooks": {
    "PreToolUse": [{
      "matcher": "Bash",
      "hooks": [{
        "type": "command",
        "command": "./block-dangerous.sh"
      }]
    }]
  }
}`}
                </code>
              </pre>
            </div>
          </section>

          <section className="flex flex-col gap-8">
            <div className="flex flex-col gap-2 text-center">
              <h2 className="text-3xl font-semibold tracking-tight">
                Every moment of a session
              </h2>
              <p className="text-slate-400">
                Hooks fire at fixed points. Pick the one that fits.
              </p>
            </div>
            <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {events.map((e, i) => (
                <li
                  key={e.name}
                  className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 backdrop-blur transition hover:border-sky-500/60"
                >
                  <span className="font-mono text-xs text-sky-400">
                    0{i + 1}
                  </span>
                  <p className="mt-2 font-mono text-sm font-semibold">
                    {e.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-400">{e.note}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="publish" className="flex scroll-mt-8 flex-col gap-8">
            <div className="flex flex-col gap-2 text-center">
              <h2 className="text-3xl font-semibold tracking-tight">
                Publish your hook
              </h2>
              <p className="text-slate-400">
                Three steps. No account needed.
              </p>
            </div>
            <ol className="grid gap-4 md:grid-cols-3">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className="flex flex-col gap-2 rounded-xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur"
                >
                  <span className="flex size-8 items-center justify-center rounded-full bg-sky-400/15 font-mono text-sm text-sky-300">
                    {i + 1}
                  </span>
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="text-sm leading-6 text-slate-400">{s.body}</p>
                </li>
              ))}
            </ol>
            <div className="flex justify-center">
              <a
                href={REPO}
                target="_blank"
                rel="noopener noreferrer"
                className={btnPrimary}
              >
                Open a pull request
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </section>

          <section
            id="faq"
            aria-labelledby="faq-heading"
            className="mx-auto flex w-full max-w-3xl scroll-mt-8 flex-col gap-8"
          >
            <div className="flex flex-col gap-2 text-center">
              <h2
                id="faq-heading"
                className="text-3xl font-semibold tracking-tight"
              >
                Frequently asked questions
              </h2>
              <p className="text-slate-400">
                Short answers before you dive in.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {faqs.map((f) => (
                <details
                  key={f.q}
                  className="faq group rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur transition open:border-sky-500/50"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 font-medium outline-none hover:text-sky-200 focus-visible:ring-2 focus-visible:ring-sky-300 [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="font-mono text-sky-400 transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="px-5 pb-5 text-sm leading-6 text-slate-400">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </main>

        <footer className="grid gap-10 border-t border-slate-800 py-10 text-sm text-slate-400 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3 lg:col-span-2">
            <span className="font-mono text-lg font-semibold tracking-tight text-slate-100">
              hook<span className="text-sky-400">hub</span>
            </span>
            <p className="max-w-sm leading-6">
              A directory of open source hooks for Claude Code. Listed hooks
              belong to their authors.
            </p>
          </div>
          <nav aria-label="HookHub" className="flex flex-col gap-3">
            <h2 className="font-semibold text-slate-100">HookHub</h2>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/hooks" className={footerLink}>
                  Browse hooks
                </Link>
              </li>
              <li>
                <a href="#publish" className={footerLink}>
                  Publish a hook
                </a>
              </li>
              <li>
                <a href="#faq" className={footerLink}>
                  FAQ
                </a>
              </li>
            </ul>
          </nav>
          <nav aria-label="Resources" className="flex flex-col gap-3">
            <h2 className="font-semibold text-slate-100">Resources</h2>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href="https://code.claude.com/docs/en/hooks"
                  className={footerLink}
                >
                  Hooks documentation
                </a>
              </li>
              <li>
                <a href={REPO} className={footerLink}>
                  HookHub on GitHub
                </a>
              </li>
            </ul>
          </nav>
        </footer>
      </div>
    </div>
  );
}
