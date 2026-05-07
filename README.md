# BD Medicine Checker

A blazing-fast, SEO-friendly Next.js 14 app to look up Bangladesh medicine prices, generic alternatives, and nearby pharmacies.

## Features

- Instant brand & generic search with debounced suggestions
- Curated dataset of widely-prescribed Bangladeshi pharma brands (Square, Beximco, Incepta, Renata, ACI, etc.)
- Generic alternatives view — see cheaper brands with same active ingredient
- Pharmacy locator across all 8 divisions, with Google Maps deep-links
- Beautiful animated UI with Framer Motion + Tailwind
- Full SEO: per-page metadata, Open Graph, JSON-LD `Drug` schema, sitemap, robots
- Fully responsive, accessible, mobile-first

## Quickstart

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Tech

- **Next.js 14** (App Router)
- **TypeScript**, **Tailwind CSS**
- **Framer Motion** for animations
- **lucide-react** for icons

## Data sources

Curated from publicly available DGDA-style medicine listings and well-known references such as MedEx Bangladesh. MRP values are typical retail prices — always verify at the point of sale.

This project is not affiliated with the DGDA, MedEx, or any pharmacy.

## Disclaimer

For educational use only. Not a substitute for medical advice. Always consult a registered physician.
