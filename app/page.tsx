import Hero from "@/components/Hero";
import MedicineCard from "@/components/MedicineCard";
import { MEDICINES } from "@/data/medicines";
import Link from "next/link";
import { ShieldCheck, Stethoscope, Map } from "lucide-react";

export default function HomePage() {
  // Pick popular set
  const popularIds = [
    "napa-500",
    "seclo-20",
    "alatrol-10",
    "amoxin-500",
    "comet-500",
    "amdocal-5",
    "monas-10",
    "azin-500",
  ];
  const popular = popularIds
    .map((id) => MEDICINES.find((m) => m.id === id))
    .filter(Boolean) as typeof MEDICINES;

  const categories = Array.from(new Set(MEDICINES.map((m) => m.category)));

  return (
    <>
      <Hero />

      <section className="max-w-6xl mx-auto px-5">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
              Popular medicines
            </h2>
            <p className="text-sm text-ink-500 mt-1">
              Most searched brands across Bangladesh.
            </p>
          </div>
          <Link
            href="/search"
            className="text-sm font-medium text-brand-700 hover:underline"
          >
            View all →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {popular.map((m, i) => (
            <MedicineCard key={m.id} med={m} index={i} />
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 mt-16">
        <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight mb-5">
          Browse by category
        </h2>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c}
              href={`/search?q=${encodeURIComponent(c)}`}
              className="px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-brand-300 hover:bg-brand-50 text-sm text-ink-700 hover:text-brand-800 transition-colors"
            >
              {c}
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 mt-16 grid md:grid-cols-3 gap-4">
        <Feature
          icon={<Stethoscope className="w-5 h-5" />}
          title="Generic alternatives"
          desc="See cheaper generic brands with the same active ingredient and strength."
        />
        <Feature
          icon={<Map className="w-5 h-5" />}
          title="Nearby pharmacies"
          desc="Browse pharmacy chains across Dhaka, Chattogram, Sylhet & more."
        />
        <Feature
          icon={<ShieldCheck className="w-5 h-5" />}
          title="DGDA-listed brands"
          desc="Curated dataset of widely-prescribed Bangladeshi pharma brands."
        />
      </section>

      <section className="max-w-6xl mx-auto px-5 mt-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900 text-white px-6 sm:px-10 py-10 sm:py-14">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, #34d399 0, transparent 40%), radial-gradient(circle at 80% 80%, #6366f1 0, transparent 40%)",
            }}
          />
          <div className="relative max-w-2xl">
            <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
              Save up to 60% by switching to a generic.
            </h3>
            <p className="mt-3 text-white/70 text-sm sm:text-base">
              Most popular medicines have multiple equivalents made by different
              Bangladeshi manufacturers. Compare and choose the one that fits
              your budget — same active ingredient, same strength.
            </p>
            <Link
              href="/#search"
              className="mt-6 inline-flex items-center gap-1 px-5 h-11 rounded-full bg-white text-ink-900 font-medium text-sm hover:bg-brand-100 transition-colors"
            >
              Start searching
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Feature({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-5">
      <span className="w-10 h-10 grid place-items-center rounded-xl bg-gradient-to-br from-brand-100 to-cyan-100 text-brand-700">
        {icon}
      </span>
      <h3 className="mt-3 font-display font-bold text-ink-900">{title}</h3>
      <p className="mt-1 text-sm text-ink-500 leading-relaxed">{desc}</p>
    </div>
  );
}
