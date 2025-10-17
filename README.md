Prysm Frontend Task – Mini Dashboard

Tech stack
- Next.js (App Router), TypeScript
- Tailwind CSS (v4) + shadcn/ui components
- Recharts for charting
- Zustand for light state where needed

Setup
1) Install deps
```bash
npm i
```
2) Environment (optional for live data)
Create `.env.local` in project root:
```
NEXT_PUBLIC_FMP_API_KEY=your_fmp_key
```
Without a key, the chart shows a safe local demo series when the API returns 401/403.

3) Run
```bash
npm run dev
```
Open http://localhost:3000

Production
```bash
npm run build && npm start
```

Features
- Intraday price chart (AAPL, 1min) using the Financial Modeling Prep endpoint. Interval selector and SMA overlays, polished tooltip, active points, and soft grid.
- Key Metrics card (center) with 8 defaults derived from the provided ADANIPOWER data.
- Custom Metrics (left) for user-defined metrics; persists to localStorage. Left card is empty on load and only shows user-added items.
- Header panel (identity, badges, 52W band, About), right-side portfolio/CTAs, and insights/score panels.

Design choices
- Theme colors use CSS variables (see `src/app/globals.css`) aligned to the reference: green line with light gradient fill, blue-tinted accents, soft grid.
- Responsiveness via simple CSS grid; important blocks map to the wireframe: header row, quick metrics row, chart + right rail, details.
- API wrapper (`src/lib/api.ts`) returns real FMP data when available; otherwise generates a chronological demo series for a reliable UX.
- Metrics defaults live in `src/lib/default-metrics.json` so non-devs can tweak values quickly.

Repo structure
- `src/app/page.tsx` – page composition
- `src/components/*` – UI sections (chart, metrics, header, right rail)
- `src/lib/api.ts` – FMP intraday fetcher + demo fallback
- `src/lib/default-metrics.json` – 8 default metrics

Notes
- Only AAPL is enabled for the free intraday tier.
- If you previously saved defaults in localStorage, we auto-migrate to keep the left card custom-only.
