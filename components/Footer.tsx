import Link from "next/link";

const REPO = "https://github.com/DmitriyReznikov/hookhub";

export default function Footer() {
  return (
    <footer className="flex flex-col gap-3 border-t border-slate-800 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
      <p>
        <span className="font-mono text-slate-300">
          hook<span className="text-sky-400">hub</span>
        </span>{" "}
        · Hooks belong to their authors.
      </p>
      <nav aria-label="Footer" className="flex gap-5">
        <Link href="/hooks" className="hover:text-sky-300">
          Browse
        </Link>
        <a
          href={REPO}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-sky-300"
        >
          GitHub<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </nav>
    </footer>
  );
}
