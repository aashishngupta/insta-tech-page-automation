# Aashishngupta.ai Content Studio

A premium editorial dashboard for curating AI-related feed items, selecting what deserves an Instagram post, reviewing generated post drafts, and pushing approved content toward publishing.

## What this MVP includes

- A polished dashboard for:
  - curated feed review
  - ranking visibility
  - post generation flow
  - draft review and publishing queue
- Sample editorial data shaped around your Instagram page:
  - AI updates
  - funding
  - prompts
  - tools
  - concepts
- Clear extension points for:
  - live RSS and API ingestion
  - Canva or custom design rendering
  - Instagram publishing via Meta APIs

## Stack

- Next.js
- React
- TypeScript

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the app:

```bash
npm run dev
```

3. Open `http://localhost:3000`

## Recommended next integrations

### 1. Feed ingestion

Create a background worker that pulls from:

- Product Hunt RSS
- Hacker News API
- curated AI news feeds
- a manually managed evergreen content bank

### 2. Ranking engine

Store score inputs in a database and compute a weighted score using:

- relevance
- novelty
- virality
- clarity potential
- source quality
- brand fit
- timeliness

### 3. Post generation

Add a service that turns a chosen feed item into:

- hook
- layman summary
- caption
- CTA
- hashtag set
- template choice

### 4. Design generation

Two good paths:

- render branded templates in code for full automation
- export to Canva/manual polish if you want human design review

### 5. Instagram publishing

Connect Meta's Instagram publishing flow so approved posts can be queued and pushed from the dashboard.

## Suggested repo growth

- `app/` UI routes
- `lib/` feed, ranking, and publishing logic
- `components/` reusable UI
- `workers/` feed sync and scheduled generation jobs
- `prisma/` or `db/` for persistence
