"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";
import { PHARMACIES } from "@/data/medicines";

export default function PharmacyPicker({ districts }: { districts: string[] }) {
  const [active, setActive] = useState<string>(districts[0] ?? "Dhaka");
  const list = useMemo(
    () => PHARMACIES.filter((p) => p.district === active),
    [active]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-5">
        {districts.map((d) => (
          <button
            key={d}
            onClick={() => setActive(d)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
              active === d
                ? "bg-ink-900 text-white border-ink-900"
                : "bg-white text-ink-700 border-slate-200 hover:border-brand-300"
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {list.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i, 8) * 0.04 }}
              className="rounded-2xl bg-white border border-slate-200 p-5 hover:border-brand-300 hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-ink-900">
                    {p.name}
                  </h3>
                  <p className="text-xs text-ink-500 mt-0.5">{p.area}, {p.district}</p>
                </div>
                {p.open24h && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-semibold uppercase tracking-wide whitespace-nowrap">
                    <Clock className="w-3 h-3" /> 24/7
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm text-ink-700 flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-600 mt-0.5 flex-none" />
                {p.address}
              </p>
              {p.phone && (
                <a
                  href={`tel:${p.phone}`}
                  className="mt-2 text-sm text-ink-700 hover:text-brand-700 flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-brand-600" /> {p.phone}
                </a>
              )}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${p.name} ${p.area} ${p.district} Bangladesh`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:underline"
              >
                Open in Google Maps →
              </a>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
