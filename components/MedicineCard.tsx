"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Pill, Tag, BadgeCheck } from "lucide-react";
import type { Medicine } from "@/data/medicines";
import { bdt } from "@/lib/format";

export default function MedicineCard({
  med,
  index = 0,
  highlightCheapest,
}: {
  med: Medicine;
  index?: number;
  highlightCheapest?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: Math.min(index, 8) * 0.04, ease: "easeOut" }}
    >
      <Link
        href={`/medicine/${med.id}`}
        className="group block rounded-2xl border border-slate-200 bg-white hover:border-brand-300 hover:shadow-xl hover:shadow-brand-500/5 transition-all p-5 h-full relative overflow-hidden"
      >
        <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-gradient-to-br from-brand-100 to-cyan-100 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative flex items-start gap-3">
          <span className="w-11 h-11 grid place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-cyan-500 text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
            <Pill className="w-5 h-5" />
          </span>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-display font-bold text-ink-900 text-[17px] truncate">
                {med.brand}
              </h3>
              {!med.prescription && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-wide uppercase px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700">
                  OTC
                </span>
              )}
              {highlightCheapest && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-wide uppercase px-1.5 py-0.5 rounded bg-amber-50 text-amber-700">
                  <BadgeCheck className="w-3 h-3" /> Cheapest
                </span>
              )}
            </div>
            <p className="text-sm text-ink-500 mt-0.5 truncate">
              {med.generic} · {med.strength} · {med.form}
            </p>
            <p className="text-xs text-ink-400 mt-1 truncate">{med.manufacturer}</p>
          </div>
        </div>

        <div className="relative mt-4 flex items-end justify-between">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-[11px] uppercase tracking-wider text-ink-400 font-medium">
                Unit
              </span>
              <span className="text-2xl font-display font-bold text-brand-700">
                {bdt(med.price)}
              </span>
            </div>
            {med.packPrice && (
              <p className="text-xs text-ink-500 mt-0.5 flex items-center gap-1">
                <Tag className="w-3 h-3" /> Pack ({med.packSize}): {bdt(med.packPrice)}
              </p>
            )}
          </div>
          <span className="text-xs font-medium text-brand-700 group-hover:translate-x-0.5 transition-transform">
            View →
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
