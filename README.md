# DevPost Pro

Turn your GitHub into your greatest recruiter. DevPost Pro analyzes a public repository and LinkedIn profile, scores authenticity, and generates LinkedIn-ready posts—with optional one-click publishing.

## Features

- **Repo + profile analysis** — Paste a public GitHub repo URL and your LinkedIn profile to kick off generation.
- **Trust scoring** — Authenticity signals are scored and surfaced with clear badges (verified, standard, or rejected with actionable feedback).
- **Three post variants** — Technical, story, and announcement tones, each with hashtags, timing hints, and recruiter relevance scores.
- **Image card preview** — Renders a shareable project card you can export for LinkedIn.
- **LinkedIn OAuth** — Connect LinkedIn to publish directly, or generate and copy posts manually.
- **n8n-powered backend** — Analysis and posting are delegated to your n8n workflows via webhooks.

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.org/)
- [NextAuth.js](https://next-auth.js.org/) (LinkedIn provider)
- [n8n](https://n8n.io/) (analyze + post webhooks)
- [Vercel](https://vercel.com/) (deployment)

## Prerequisites

- Node.js 18+
- An n8n instance with workflows exposing:
  - `POST /webhook/analyze` — validates the repo/profile and returns posts + trust data
  - `POST /webhook/post-to-linkedin` — publishes a selected post (optional)
- A [LinkedIn Developer](https://www.linkedin.com/developers/) app (only required for OAuth posting)

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/danishah17/devpost-pro.git
cd devpost-pro
npm install
```

### 2. Configure environment variables

Copy the example env file and fill in your values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_N8N_ANALYZE_URL` | Full URL to your n8n analyze webhook |
| `NEXT_PUBLIC_N8N_POST_URL` | Full URL to your n8n LinkedIn post webhook |
| `NEXTAUTH_URL` | App URL (e.g. `http://localhost:3000` locally) |
| `NEXTAUTH_SECRET` | Random secret — generate with `openssl rand -base64 32` |
| `LINKEDIN_CLIENT_ID` | LinkedIn OAuth client ID |
| `LINKEDIN_CLIENT_SECRET` | LinkedIn OAuth client secret |

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## n8n Integration

The frontend proxies requests to your n8n workflows:

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/analyze` | `POST` | Forwards `github_url`, `linkedin_url`, `tone`, and optional LinkedIn tokens to n8n |
| `/api/post` | `POST` | Forwards post content and image data to n8n for LinkedIn publishing |

Your analyze webhook should return either:

- `{ "status": "success", ... }` — trust score, profile data, three post variants, and image card HTML
- `{ "status": "rejected", "rejection_reason": "..." }` — when the trust score is too low

Only **public** GitHub repositories are supported.

## Trust Score Guide

| Score | Meaning |
|-------|---------|
| **80+** | Strong authenticity signals — verified badge |
| **60–79** | Proceed with standard badge / disclaimer |
| **&lt;60** | Likely rejected with a specific reason |

## Deployment

Deploy to Vercel with one command:

```bash
npm run deploy
```

Or connect the GitHub repo in the [Vercel dashboard](https://vercel.com/new). Set the same environment variables in your Vercel project settings.

## Project Structure

```
app/
  api/analyze/     # Proxy to n8n analyze webhook
  api/post/        # Proxy to n8n LinkedIn post webhook
  api/auth/        # NextAuth LinkedIn OAuth
  results/         # Post preview, editing, and publish UI
  page.tsx         # Main input form
components/        # UI components (forms, cards, loaders)
lib/               # Auth, n8n client, types, validation
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run deploy` | Deploy to Vercel |

## License

Private — all rights reserved.
