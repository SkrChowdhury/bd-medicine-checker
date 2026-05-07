import { MEDICINES, PHARMACIES, type Medicine, type Pharmacy } from "@/data/medicines";

const norm = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();

function score(m: Medicine, q: string) {
  const query = norm(q);
  if (!query) return 0;
  let s = 0;
  const brand = norm(m.brand);
  const generic = norm(m.generic);
  if (brand === query) s += 100;
  if (generic === query) s += 80;
  if (brand.startsWith(query)) s += 40;
  if (generic.startsWith(query)) s += 30;
  if (brand.includes(query)) s += 15;
  if (generic.includes(query)) s += 12;
  if (norm(m.category).includes(query)) s += 6;
  if (m.indications.some((i) => norm(i).includes(query))) s += 5;
  if (norm(m.manufacturer).includes(query)) s += 3;
  return s;
}

export function searchMedicines(q: string, limit = 20): Medicine[] {
  if (!q?.trim()) return MEDICINES.slice(0, limit);
  return MEDICINES
    .map((m) => ({ m, s: score(m, q) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((x) => x.m);
}

export function getMedicineById(id: string): Medicine | undefined {
  return MEDICINES.find((m) => m.id === id);
}

export function getGenericAlternatives(med: Medicine): Medicine[] {
  return MEDICINES.filter(
    (m) => m.id !== med.id && m.generic.toLowerCase() === med.generic.toLowerCase()
  ).sort((a, b) => a.price - b.price);
}

export function getPharmaciesByDistrict(district?: string): Pharmacy[] {
  if (!district) return PHARMACIES;
  return PHARMACIES.filter(
    (p) => p.district.toLowerCase() === district.toLowerCase()
  );
}

export function getCheapestAlternative(med: Medicine): Medicine | undefined {
  const same = MEDICINES.filter(
    (m) => m.generic.toLowerCase() === med.generic.toLowerCase()
  ).sort((a, b) => a.price - b.price);
  return same[0];
}
