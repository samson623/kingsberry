# RelayList — Collectible Cross‑Posting (Manual) MVP

This is a **vibe‑coding friendly** starter you can plug into other projects and models. It ships a monorepo layout with:

- **web/**: React + Vite + TypeScript + Tailwind UI
- **api/**: Express + TypeScript API server with stubbed comparables endpoint
- **shared/**: shared types & schemas (Zod)
- **supabase/**: SQL schema (RLS enabled) to paste into Supabase SQL editor
- **templates/**: CSV import sample, export pack guide, and placeholder iPDF note

> Working name: **RelayList**. Rename later as you like.

## Sections (how to work it out)

1) **Environment & Keys**
   - Copy `.env.example` → `.env` in `/api` and `/web` (both use Supabase). Fill in `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` for web, and `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` for API.

2) **Database & Storage**
   - Open Supabase → SQL editor → paste `/supabase/schema.sql` → run.
   - Create a storage bucket `media` (public). Web app will upload and auto‑optimize client‑side later.

3) **Shared Types**
   - Edit `/packages/shared/src/types.ts` to extend attributes for your categories.

4) **Web App (UI)**
   - Install deps: `cd packages/web && npm i` (or `pnpm i`) then `npm run dev`.
   - Pages: Items list, New Item wizard, Item Detail (with **Comparables** panel), Pricing Rules.

5) **API Server**
   - `cd packages/api && npm i && npm run dev`.
   - Endpoints: `/health`, `/api/items/:id/comps` (returns normalized comparables), `/api/items/:id/export-pack` (stub).

6) **Comparables (Sources)**
   - Start with mocked data in API (see `mockComps.ts`). Replace with real adapters (eBay, etc.) when you add credentials.

7) **Exports**
   - Export Packs: images, `listing.txt`, `metadata.json`, and `how-to-post` memo. Fill in `/packages/api/src/exports/exportPack.ts` later.

8) **Imports**
   - Use `/templates/csv/sample_items.csv` as the header guide.
   - Google Sheets: publish to CSV and paste URL into Import UI (stubbed).
   - iPDF: see `/templates/ipdf/README.md` placeholder.

9) **Repricing**
   - Per-user JSON rules in `pricing_rules`. Edit in Web → Pricing page and wire to API for preview/apply.

10) **Cost Telemetry**
   - API logs to `operations_log`. Use these to compute per-user cost footprint.

## Quickstart

```bash
# 1) DB
# In Supabase SQL editor: paste supabase/schema.sql and run.

# 2) Web (React)
cd packages/web
npm i
npm run dev

# 3) API (Express)
cd ../api
npm i
npm run dev
```
