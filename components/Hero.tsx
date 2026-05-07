"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import SearchBox from "./SearchBox";

export default function Hero() {
  return (
    <section
      id="search"
      className="relative isolate overflow-hidden pt-10 sm:pt-16 pb-10 sm:pb-16"
    >
      <div className="aurora" aria-hidden />
      <div className="absolute inset-0 dotted-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

      <div className="relative max-w-4xl mx-auto px-5 text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-medium text-ink-700 mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-brand-600" />
          DGDA-listed brands · Generic alternatives · Pharmacy locator
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="font-display font-extrabold tracking-tight text-balance text-4xl sm:text-5xl md:text-6xl leading-[1.05]"
        >
          Find any medicine in <span className="gradient-text">Bangladesh</span>
          <br className="hidden sm:block" /> with the right price.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-5 text-ink-500 text-base sm:text-lg max-w-2xl mx-auto text-balance"
        >
          Search a brand or generic name to instantly see MRP, cheaper generic
          alternatives, and pharmacies near you across all 8 divisions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-8 sm:mt-10 max-w-2xl mx-auto"
        >
          <SearchBox autoFocus={false} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 grid grid-cols-3 max-w-md mx-auto gap-3 text-xs text-ink-500"
        >
          <Stat value="50+" label="Brands indexed" />
          <Stat value="20+" label="Generics" />
          <Stat value="8" label="Divisions" />
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl glass px-3 py-2.5">
      <div className="font-display font-bold text-ink-900 text-lg leading-none">
        {value}
      </div>
      <div className="mt-1 text-[11px] uppercase tracking-wider text-ink-500">
        {label}
      </div>
    </div>
  );
}
