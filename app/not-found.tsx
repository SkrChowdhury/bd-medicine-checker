import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto px-5 py-24 text-center">
      <p className="text-7xl font-display font-extrabold gradient-text">404</p>
      <h1 className="mt-4 font-display font-bold text-2xl">Medicine not found</h1>
      <p className="mt-2 text-ink-500">
        We couldn&apos;t find what you were looking for. Try a fresh search.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-1 px-5 h-11 rounded-full bg-ink-900 text-white font-medium text-sm hover:bg-ink-700 transition-colors"
      >
        Back to home
      </Link>
    </div>
  );
}
