import Link from "next/link";
import { Pill } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200/80 bg-white/60">
      <div className="max-w-6xl mx-auto px-5 py-10 grid sm:grid-cols-3 gap-8 text-sm">
        <div>
          <div className="flex items-center gap-2 font-display font-bold text-[15px]">
            <span className="w-7 h-7 grid place-items-center rounded-lg bg-gradient-to-br from-brand-400 to-cyan-500 text-white">
              <Pill className="w-4 h-4" />
            </span>
            BD Medicine Checker
          </div>
          <p className="mt-3 text-ink-500 leading-relaxed">
            Find Bangladesh medicine prices, generic alternatives and nearby
            pharmacies in seconds. Built with public DGDA-style data.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-ink-800 mb-3">Explore</h4>
          <ul className="space-y-2 text-ink-600">
            <li><Link href="/" className="hover:text-ink-900">Search medicines</Link></li>
            <li><Link href="/pharmacies" className="hover:text-ink-900">Nearby pharmacies</Link></li>
            <li><Link href="/about" className="hover:text-ink-900">About this project</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-ink-800 mb-3">Disclaimer</h4>
          <p className="text-ink-500 leading-relaxed">
            Information is for educational use only. Always consult a registered
            physician and verify prices at the point of sale. Not affiliated
            with DGDA or any pharmacy.
          </p>
        </div>
      </div>
      <div className="border-t border-slate-200/80 py-4 text-center text-xs text-ink-500">
        © {new Date().getFullYear()} BD Medicine Checker · Made for Bangladesh
      </div>
    </footer>
  );
}
