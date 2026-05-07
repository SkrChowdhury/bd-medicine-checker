"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Loader2, Pill, X } from "lucide-react";
import type { Medicine } from "@/data/medicines";
import { bdt } from "@/lib/format";

const POPULAR = ["Napa", "Seclo", "Alatrol", "Amoxicillin", "Metformin", "Esomeprazole"];

export default function SearchBox({
  initialQuery = "",
  autoFocus = true,
}: {
  initialQuery?: string;
  autoFocus?: boolean;
}) {
  const router = useRouter();
  const [q, setQ] = useState(initialQuery);
  const [results, setResults] = useState<Medicine[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const wrapRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Debounced search
  useEffect(() => {
    if (!q.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const handle = setTimeout(async () => {
      abortRef.current?.abort();
      const ctrl = new AbortController();
      abortRef.current = ctrl;
      try {
        const r = await fetch(`/api/search?q=${encodeURIComponent(q)}&limit=8`, {
          signal: ctrl.signal,
        });
        const data = await r.json();
        setResults(data.results ?? []);
      } catch (e) {
        if ((e as Error).name !== "AbortError") setResults([]);
      } finally {
        setLoading(false);
      }
    }, 180);
    return () => clearTimeout(handle);
  }, [q]);

  // Close on outside click
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const showDropdown = open && (q.trim().length > 0 || results.length > 0);

  const onSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const target = activeIdx >= 0 ? results[activeIdx] : results[0];
    if (target) {
      router.push(`/medicine/${target.id}`);
      setOpen(false);
    } else if (q.trim()) {
      router.push(`/search?q=${encodeURIComponent(q.trim())}`);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, -1));
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const placeholder = useMemo(
    () => "Search medicine, generic, or symptom… (e.g. Napa, Paracetamol)",
    []
  );

  return (
    <div ref={wrapRef} className="relative w-full">
      <form
        onSubmit={onSubmit}
        className="relative group"
        role="search"
        aria-label="Medicine search"
      >
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-brand-400 via-cyan-400 to-indigo-500 opacity-0 group-focus-within:opacity-100 blur-md transition-opacity" />
          <div className="relative flex items-center bg-white rounded-2xl border border-slate-200 shadow-sm group-focus-within:shadow-xl group-focus-within:shadow-brand-500/10 transition-shadow">
            <span className="pl-4 text-ink-400">
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin text-brand-500" />
              ) : (
                <Search className="w-5 h-5" />
              )}
            </span>
            <input
              type="search"
              value={q}
              autoFocus={autoFocus}
              onChange={(e) => {
                setQ(e.target.value);
                setOpen(true);
                setActiveIdx(-1);
              }}
              onFocus={() => setOpen(true)}
              onKeyDown={onKeyDown}
              placeholder={placeholder}
              className="flex-1 bg-transparent px-3 py-4 sm:py-5 text-[15px] sm:text-base outline-none placeholder:text-ink-400"
              aria-label="Search medicine"
              autoComplete="off"
            />
            {q && (
              <button
                type="button"
                aria-label="Clear"
                onClick={() => {
                  setQ("");
                  setResults([]);
                }}
                className="px-2 text-ink-400 hover:text-ink-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="submit"
              className="hidden sm:inline-flex items-center gap-1 mr-2 px-4 h-10 rounded-xl bg-ink-900 text-white text-sm font-medium hover:bg-ink-700 transition-colors"
            >
              Search
            </button>
          </div>
        </motion.div>
      </form>

      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute z-30 left-0 right-0 mt-2 rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-ink-900/10 overflow-hidden"
          >
            {results.length === 0 && !loading ? (
              <div className="p-5">
                <p className="text-sm text-ink-500 mb-3">Popular searches</p>
                <div className="flex flex-wrap gap-2">
                  {POPULAR.map((p) => (
                    <button
                      key={p}
                      onClick={() => {
                        setQ(p);
                        setOpen(true);
                      }}
                      className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-sm text-ink-700 transition-colors"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <ul className="max-h-[60vh] overflow-y-auto scrollbar-thin">
                {results.map((m, i) => (
                  <li key={m.id}>
                    <button
                      onMouseEnter={() => setActiveIdx(i)}
                      onClick={() => {
                        router.push(`/medicine/${m.id}`);
                        setOpen(false);
                      }}
                      className={`w-full text-left flex items-center gap-3 px-4 py-3 transition-colors ${
                        activeIdx === i ? "bg-brand-50" : "hover:bg-slate-50"
                      }`}
                    >
                      <span className="w-9 h-9 grid place-items-center rounded-lg bg-gradient-to-br from-brand-100 to-cyan-100 text-brand-700">
                        <Pill className="w-4 h-4" />
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="flex items-baseline gap-2">
                          <span className="font-semibold text-ink-900 truncate">
                            {m.brand}
                          </span>
                          <span className="text-xs text-ink-500 truncate">
                            {m.strength} · {m.form}
                          </span>
                        </span>
                        <span className="block text-xs text-ink-500 truncate">
                          {m.generic} · {m.manufacturer}
                        </span>
                      </span>
                      <span className="text-sm font-semibold text-brand-700 whitespace-nowrap">
                        {bdt(m.price)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
