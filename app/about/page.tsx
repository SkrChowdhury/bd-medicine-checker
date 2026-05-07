import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "About BD Medicine Checker — what it is, where the data comes from, and how to contribute.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <article className="max-w-3xl mx-auto px-5 py-12 prose prose-slate">
      <h1 className="font-display font-extrabold text-4xl tracking-tight">
        About BD Medicine Checker
      </h1>
      <p className="text-ink-600 leading-relaxed">
        BD Medicine Checker is a free, open project that helps people in
        Bangladesh quickly look up medicine prices, find cheaper generic
        alternatives, and locate nearby pharmacies. It is not affiliated with
        the DGDA, MedEx, or any specific pharmacy.
      </p>

      <h2 className="font-display font-bold text-2xl mt-8">Where the data comes from</h2>
      <ul className="text-ink-700 list-disc pl-5 space-y-1">
        <li>
          Brand and generic listings curated from publicly available DGDA
          (Directorate General of Drug Administration) records and well-known
          medicine references such as MedEx Bangladesh.
        </li>
        <li>
          MRP (Maximum Retail Price) values are typical retail prices; verify at
          the point of sale.
        </li>
        <li>
          Pharmacy listings include nationwide chains (Lazz Pharma, Tamanna
          Pharma Plus, Apex, and others) and notable local stores.
        </li>
      </ul>

      <h2 className="font-display font-bold text-2xl mt-8">Important notice</h2>
      <p className="text-ink-600 leading-relaxed">
        The information on this site is for educational and reference purposes
        only and is not medical advice. Always consult a registered physician
        before starting, stopping, or changing any medicine.
      </p>

      <h2 className="font-display font-bold text-2xl mt-8">Built with</h2>
      <p className="text-ink-600 leading-relaxed">
        Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, and a
        focus on accessibility and SEO.
      </p>
    </article>
  );
}
