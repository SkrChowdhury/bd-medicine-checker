import type { MetadataRoute } from "next";
import { MEDICINES } from "@/data/medicines";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bd-medicine-checker.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["", "/search", "/pharmacies", "/about"].map((path) => ({
    url: `${SITE}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const medicineRoutes = MEDICINES.map((m) => ({
    url: `${SITE}/medicine/${m.id}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...medicineRoutes];
}
