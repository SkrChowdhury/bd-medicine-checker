import type { Metadata } from "next";
import PharmacyPicker from "@/components/PharmacyPicker";
import { DISTRICTS } from "@/data/medicines";

export const metadata: Metadata = {
  title: "Pharmacies near you in Bangladesh",
  description:
    "Find pharmacies across Dhaka, Chattogram, Sylhet, Rajshahi, Khulna, Barishal, Rangpur and Mymensingh — including 24/7 chains.",
  alternates: { canonical: "/pharmacies" },
};

export default function PharmaciesPage() {
  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
        Pharmacies near <span className="gradient-text">you</span>
      </h1>
      <p className="text-ink-500 mt-2 max-w-2xl">
        Browse pharmacy chains and local stores across all 8 divisions of
        Bangladesh. Tap a pharmacy to open it in Google Maps.
      </p>
      <div className="mt-8">
        <PharmacyPicker districts={DISTRICTS} />
      </div>
    </div>
  );
}
