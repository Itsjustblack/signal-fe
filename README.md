# Signal — client

The front end for the lead triage workflow. Upload a lead export, watch the run, then read the
ranked list and take the CSV away with you.

React 19 · TypeScript · Vite · Tailwind CSS v4 · TanStack Query. No back end of its own: it posts
the CSV straight to the n8n webhook, then reads run history and results back from two more
endpoints on the same API.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check then bundle to dist/
npm run lint
```

The webhook URL is baked in and overridable — copy `.env.example` to `.env` and point
`VITE_WEBHOOK_URL` at `/webhook-test/staging` while testing against an open n8n editor. The webhook
already returns CORS headers for `localhost:5173`; a new origin needs adding there before it will
answer the browser.

The run-history and per-run reads (`/all-leads`, `/get-sheet`) hang off a separate base URL,
`VITE_API_BASE_URL`, also overridable in `.env` and subject to the same CORS requirement.

## How it holds data

- `useTriage` posts the file to the webhook, then holds the returned rows in memory under a
  temporary ID and seeds that run's query cache with them, so the summary page renders without a
  round trip. That temporary run isn't fetchable again after a reload — it only lives until the
  workflow files it as a sheet.
- `useRunList` reads the run history from `GET /all-leads`, and is invalidated after every upload
  so a newly filed run shows up on the next fetch.
- `useRun` reads one run's rows from `POST /get-sheet` by sheet ID, falling back to the in-memory
  pending run if that ID hasn't been filed yet.
- Filed runs are immutable, so `staleTime: Infinity` is the default for every query; the run list
  is the one query that gets explicitly invalidated.

## Layout

```
src/
  components/landing/   hero, upload panel, example output, pipeline, scoring, matrix, history
  components/run/       stat cards, stage donut, lead table, pager
  components/ui/        button, card, alert, stage pill, eyebrow
  hooks/                TanStack Query hooks, upload progress
  lib/                  API client, path builders, formatters, stage rules, CSV
  pages/                landing, run summary, lead data
```

Routing is React Router's `BrowserRouter` — `/`, `/runs/:id`, `/runs/:id/data`. The host must serve
`index.html` for any unmatched path; Vite's dev server does this automatically, but a static
production host needs SPA fallback configured explicitly.

## Stages

The workflow writes `Disqualify` on the low-fit path and `Disqualified` on the model-scored path.
`lib/stages.ts` folds both onto one bucket, so the split reads as three stages rather than four.
