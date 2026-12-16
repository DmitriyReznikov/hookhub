import Link from "next/link";

const REPO = "https://github.com/DmitriyReznikov/hookhub";

export default function Footer() {
  return (
    <footer className="flex flex-col gap-3 border-t border-green-200 py-6 text-sm text-green-800 sm:flex-row sm:items-center sm:justify-between">
      <p>
        <span className="font-mono text-green-950">
          hook<span className="text-green-700">hub</span>
        </span>{" "}
        · Hooks belong to their authors.
      </p>
      <nav aria-label="Footer" className="flex gap-5">
        <Link href="/hooks" className="hover:text-pink-700">
          Browse
        </Link>
        <a
          href={REPO}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-pink-700"
        >
          GitHub<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </nav>
    </footer>
  );
}
