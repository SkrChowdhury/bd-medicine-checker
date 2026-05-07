import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getCheapestAlternative,
  getGenericAlternatives,
  getMedicineById,
} from "@/lib/search";
import { MEDICINES, PHARMACIES } from "@/data/medicines";
import { bdt } from "@/lib/format";
import MedicineCard from "@/components/MedicineCard";
import PharmacyPicker from "@/components/PharmacyPicker";
import {
  Pill,
  Building2,
  AlertTriangle,
  ListChecks,
  Sparkles,
} from "lucide-react";

type Props = { params: { id: string } };

export function generateStaticParams() {
  return MEDICINES.map((m) => ({ id: m.id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const m = getMedicineById(params.id);
  if (!m) return { title: "Medicine not found" };
  return {
    title: `${m.brand} ${m.strength} (${m.generic}) — Price in Bangladesh`,
    description: `${m.brand} ${m.strength} by ${m.manufacturer}. Price ${bdt(
      m.price
    )} per ${m.form.toLowerCase()}. Generic: ${m.generic}. Indications: ${m.indications.join(", ")}.`,
    alternates: { canonical: `/medicine/${m.id}` },
    openGraph: {
      title: `${m.brand} ${m.strength}`,
      description: `Price ${bdt(m.price)} · Generic: ${m.generic}`,
    },
  };
}

export default function MedicinePage({ params }: Props) {
  const med = getMedicineById(params.id);
  if (!med) notFound();

  const alternatives = getGenericAlternatives(med);
  const cheapest = getCheapestAlternative(med);
  const isCheapest = cheapest?.id === med.id;
  const districts = Array.from(new Set(PHARMACIES.map((p) => p.district)));

  // structured data for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Drug",
    name: med.brand,
    activeIngredient: med.generic,
    drugUnit: med.form,
    manufacturer: { "@type": "Organization", name: med.manufacturer },
    description: med.indications.join(", "),
    offers: {
      "@type": "Offer",
      priceCurrency: "BDT",
      price: med.price,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <article className="max-w-6xl mx-auto px-5 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="text-xs text-ink-500 mb-4">
        <Link href="/" className="hover:text-ink-900">Home</Link>
        <span className="mx-1.5">/</span>
        <Link
          href={`/search?q=${encodeURIComponent(med.generic)}`}
          className="hover:text-ink-900"
        >
          {med.generic}
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink-700">{med.brand}</span>
      </nav>

      {/* Hero panel */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 sm:p-10">
        <div
          className="absolute inset-0 opacity-50 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 90% 10%, rgba(16,185,129,.18), transparent 40%), radial-gradient(circle at 0% 100%, rgba(99,102,241,.14), transparent 40%)",
          }}
        />
        <div className="relative grid md:grid-cols-[1fr_auto] gap-8 items-start">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold">
              <Pill className="w-3.5 h-3.5" /> {med.category}
            </div>
            <h1 className="mt-3 font-display font-extrabold tracking-tight text-3xl sm:text-5xl">
              {med.brand}{" "}
              <span className="text-ink-400 font-bold">{med.strength}</span>
            </h1>
            <p className="mt-2 text-ink-600">
              <span className="font-medium text-ink-900">{med.generic}</span> ·{" "}
              {med.form} · by{" "}
              <span className="font-medium">{med.manufacturer}</span>
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold ${
                  med.prescription
                    ? "bg-rose-50 text-rose-700"
                    : "bg-emerald-50 text-emerald-700"
                }`}
              >
                {med.prescription ? "Prescription required" : "Over-the-counter"}
              </span>
              {isCheapest && alternatives.length > 0 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-50 text-amber-800">
                  <Sparkles className="w-3.5 h-3.5" /> Best price for {med.generic}
                </span>
              )}
            </div>

            {med.dosage && (
              <p className="mt-5 text-sm text-ink-700 max-w-prose">
                <span className="font-semibold">Suggested dosage:</span>{" "}
                {med.dosage}
              </p>
            )}
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-ink-900 to-ink-800 text-white p-5 sm:p-6 min-w-[240px]">
            <p className="text-[11px] uppercase tracking-widest text-white/60">
              Unit price (MRP)
            </p>
            <p className="font-display font-extrabold text-4xl mt-1">
              {bdt(med.price)}
            </p>
            <div className="mt-4 pt-4 border-t border-white/15 text-sm text-white/80">
              <p className="flex justify-between">
                <span>Pack</span>
                <span className="text-white">{med.packSize}</span>
              </p>
              {med.packPrice && (
                <p className="flex justify-between mt-1">
                  <span>Pack price</span>
                  <span className="text-white font-semibold">
                    {bdt(med.packPrice)}
                  </span>
                </p>
              )}
            </div>
            {!isCheapest && cheapest && (
              <Link
                href={`/medicine/${cheapest.id}`}
                className="mt-5 block text-center px-4 h-10 leading-[2.5rem] rounded-xl bg-brand-400 text-ink-900 font-semibold text-sm hover:bg-brand-300 transition-colors"
              >
                Cheaper: {cheapest.brand} · {bdt(cheapest.price)}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Indications + side effects */}
      <section className="mt-8 grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-6">
          <h2 className="flex items-center gap-2 font-display font-bold text-lg">
            <ListChecks className="w-5 h-5 text-brand-600" /> Indications
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-ink-700">
            {med.indications.map((i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-500 flex-none" />
                <span>{i}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-6">
          <h2 className="flex items-center gap-2 font-display font-bold text-lg">
            <AlertTriangle className="w-5 h-5 text-amber-500" /> Side effects
          </h2>
          {med.sideEffects?.length ? (
            <ul className="mt-3 space-y-2 text-sm text-ink-700">
              {med.sideEffects.map((s) => (
                <li key={s} className="flex gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 flex-none" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-ink-500 mt-3">
              Generally well tolerated. Consult your physician for guidance.
            </p>
          )}
        </div>
      </section>

      {/* Generic alternatives */}
      <section className="mt-12">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="font-display font-bold text-2xl tracking-tight">
              Generic alternatives
            </h2>
            <p className="text-sm text-ink-500 mt-1">
              Same active ingredient ({med.generic}, {med.strength}) — other
              brands available in Bangladesh.
            </p>
          </div>
        </div>
        {alternatives.length === 0 ? (
          <p className="text-sm text-ink-500">
            No alternative brand recorded yet. We&apos;ll keep adding more.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {alternatives.map((a, i) => (
              <MedicineCard
                key={a.id}
                med={a}
                index={i}
                highlightCheapest={cheapest?.id === a.id}
              />
            ))}
          </div>
        )}
      </section>

      {/* Pharmacies */}
      <section className="mt-12">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="flex items-center gap-2 font-display font-bold text-2xl tracking-tight">
              <Building2 className="w-6 h-6 text-brand-600" /> Nearby pharmacies
            </h2>
            <p className="text-sm text-ink-500 mt-1">
              Pharmacy chains and local stores that typically stock this medicine.
            </p>
          </div>
        </div>
        <PharmacyPicker districts={districts} />
      </section>
    </article>
  );
}
