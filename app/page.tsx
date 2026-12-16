import Link from "next/link";
import Footer from "@/components/Footer";
import { hooks } from "@/lib/hooks";

const REPO = "https://github.com/DmitriyReznikov/hookhub";

const btnPrimary =
  "inline-flex items-center justify-center rounded-lg bg-lime-400 px-5 py-3 text-sm font-semibold text-green-950 shadow-[0_0_30px_-4px] shadow-lime-400/70 transition hover:bg-lime-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700";
const btnGhost =
  "inline-flex items-center justify-center rounded-lg border border-green-300 bg-white/60 px-5 py-3 text-sm font-semibold text-green-950 transition hover:border-pink-400 hover:text-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700";

export default function Home() {
  return (
    <div className="landing relative flex flex-1 flex-col overflow-hidden bg-lime-50 font-sans text-green-950">
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 sm:px-6 lg:px-8">
        <header className="py-6">
          <span className="font-mono text-lg font-semibold tracking-tight">
            hook<span className="text-green-700">hub</span>
          </span>
        </header>

        <main className="flex flex-1 flex-col items-center justify-center gap-8 py-16 text-center">
          <h1 className="max-w-3xl text-balance text-5xl font-semibold tracking-tight sm:text-7xl">
            Hooks for Claude Code
          </h1>
          <p className="max-w-md text-balance text-lg leading-8 text-green-800">
            {hooks.length} open source hooks, in one place.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/hooks" className={btnPrimary}>
              Browse hooks
            </Link>
            <a
              href={REPO}
              target="_blank"
              rel="noopener noreferrer"
              className={btnGhost}
            >
              Publish a hook
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
