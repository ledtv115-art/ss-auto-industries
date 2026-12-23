# SS Auto Industries — Website

Modern B2B industrial website for **SS Auto Industries**, a tractor parts manufacturer based in Industrial Area C, Dhandari Kalan, Ludhiana, Punjab 141003, India.

## Tech Stack
- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (smooth scroll & interactive animations)
- **Lucide React** (crisp industrial iconography)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm start
```

## Editing Content

All editable business content lives in **one file**:
- [`src/data/site.ts`](src/data/site.ts) — Company details, phone/WhatsApp number, product categories, manufacturing capabilities, Why Choose Us items, industries served, gallery items, and quotation dropdown options.

Replace representative photos inside `public/images/` with actual factory/product photographs whenever ready (keeping filenames or updating the paths in `src/data/site.ts`).
