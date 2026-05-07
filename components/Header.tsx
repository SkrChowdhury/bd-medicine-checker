"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Pill, Search, MapPin } from "lucide-react";

export default function Header() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="sticky top-0 z-40 backdrop-blur-md bg-white/70 border-b border-slate-200/70"
    >
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="relative w-9 h-9 grid place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-cyan-500 text-white shadow-md shadow-brand-500/30 group-hover:shadow-brand-500/60 transition-shadow">
            <Pill className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-rose-400 animate-pulse" />
          </span>
          <span className="font-display font-bold text-[17px] tracking-tight">
            BD Medicine <span className="gradient-text">Checker</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 text-sm">
          <Link
            href="/"
            className="px-3 py-2 rounded-lg text-ink-700 hover:bg-slate-100 transition-colors flex items-center gap-1.5"
          >
            <Search className="w-4 h-4" /> Search
          </Link>
          <Link
            href="/pharmacies"
            className="px-3 py-2 rounded-lg text-ink-700 hover:bg-slate-100 transition-colors flex items-center gap-1.5"
          >
            <MapPin className="w-4 h-4" /> Pharmacies
          </Link>
          <Link
            href="/about"
            className="px-3 py-2 rounded-lg text-ink-700 hover:bg-slate-100 transition-colors"
          >
            About
          </Link>
        </nav>

        <Link
          href="/#search"
          className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium px-4 h-9 rounded-full bg-ink-900 text-white hover:bg-ink-700 transition-colors"
        >
          Search now
        </Link>
      </div>
    </motion.header>
  );
}
