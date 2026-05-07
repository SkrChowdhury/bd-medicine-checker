import type { Metadata } from "next";
import SearchBox from "@/components/SearchBox";
import MedicineCard from "@/components/MedicineCard";
import { searchMedicines } from "@/lib/search";
import { MEDICINES } from "@/data/medicines";

type Props = { searchParams: { q?: string } };

export function generateMetadata({ searchParams }: Props): Metadata {
  const q = searchParams.q?.trim();
  return {
    title: q ? `Results for "${q}"` : "Search medicines",
    description: q
      ? `Browse Bangladesh medicines matching "${q}" with prices and generic alternatives.`
      : "Search and compare Bangladesh medicine prices and generic alternatives.",
    alternates: { canonical: q ? `/search?q=${encodeURIComponent(q)}` : "/search" },
  };
}

export default function SearchPage({ searchParams }: Props) {
  const q = (searchParams.q ?? "").trim();
  const results = q ? searchMedicines(q, 50) : MEDICINES;

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
        {q ? (
          <>
            Results for <span className="gradient-text">&ldquo;{q}&rdquo;</span>
          </>
        ) : (
          <>All medicines</>
        )}
      </h1>
      <p className="text-ink-500 mt-2 text-sm">
        {results.length} {results.length === 1 ? "match" : "matches"} found.
      </p>

      <div className="mt-6 max-w-2xl">
        <SearchBox initialQuery={q} autoFocus={false} />
      </div>

      {results.length === 0 ? (
        <div className="mt-12 text-center py-16 rounded-2xl bg-white border border-slate-200">
          <p className="text-ink-700 font-medium">No medicines found.</p>
          <p className="text-sm text-ink-500 mt-1">
            Try another brand, generic, or category.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map((m, i) => (
            <MedicineCard key={m.id} med={m} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
