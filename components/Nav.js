import Link from "next/link";

export default function Nav() {
  return (
    <nav className="border-b border-ink/10">
      <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link href="/" className="font-display text-xl font-semibold text-ink">
          Book Swap
        </Link>
        <Link
          href="/add"
          className="px-4 py-2 rounded-md bg-forest text-card text-sm font-medium hover:bg-forest2 transition-colors"
        >
          + Add a book
        </Link>
      </div>
    </nav>
  );
}
