# CSRDReport — CLAUDE.md

## Project Overview
**CSRDReport** — SaaS platform that uses AI (Claude) to help EU companies generate CSRD-compliant sustainability reports automatically.

**Target users**: CFOs, CSR/ESG managers, compliance teams at companies subject to EU CSRD directive (50,000+ companies by 2026)

**Key value prop**: Reduce CSRD report production from 6-12 months to 2-5 days using AI-powered generation of all ESRS sections.

## Tech Stack
- **Framework**: Next.js 15 (App Router) + TypeScript strict
- **Database**: Neon PostgreSQL + Drizzle ORM (neon-http driver)
- **Auth**: NextAuth v5 + Google OAuth + DrizzleAdapter
- **Payments**: Stripe (subscriptions: Free / Pro €49/mo / Enterprise €199/mo)
- **AI**: Anthropic Claude (claude-sonnet-4-6) for report generation
- **UI**: Tailwind CSS + Radix UI + shadcn/ui
- **Design**: Template A — Executive SaaS (midnight blue #0F172A, indigo #6366F1)
- **Deployment**: Vercel

## Commands
```bash
npm run dev          # Dev server (Turbopack)
npm run build        # Production build
npm run db:push      # Push schema to Neon DB
npm run db:studio    # Open Drizzle Studio
npm run db:seed      # Seed demo data
npm run db:generate  # Generate migrations
npm run bootstrap:check      # Check missing env vars
npm run bootstrap:provision  # Provision GitHub + Vercel + DB
```

## Architecture
```
app/
  (auth)/login/         — Google OAuth login page
  (dashboard)/          — Protected dashboard & settings
  (marketing)/          — Public landing page (11-section layout)
  admin/                — Admin panel (role=admin required)
  api/
    auth/[...nextauth]/ — NextAuth handler
    stripe/webhook/     — Stripe webhook handler
    ai/chat/            — Claude streaming API (SSE)
    contact/            — Contact form handler (Resend/Brevo/DB)
  contact/              — Public contact page

components/
  ui/                   — Reusable UI components (button, card, badge, input, etc.)
  shared/               — Navbar, Footer

lib/
  auth.ts               — NextAuth config
  db.ts                 — Drizzle DB client (neon-http)
  stripe.ts             — Stripe client + plan config
  ai.ts                 — Anthropic client + CSRD system prompt
  utils.ts              — cn() utility

server/
  actions/              — Server Actions (auth.ts, stripe.ts)
  queries/              — DB queries (users.ts, subscriptions.ts)

db/
  schema.ts             — Full DB schema (NextAuth + domain tables)
  seed.ts               — Demo data seeder
```

## Domain Model
- **users**: NextAuth users + role + stripeCustomerId + company info
- **subscriptions**: Stripe subscription tracking + plan limits
- **company_profiles**: Company ESG context for report generation
- **reports**: CSRD reports (draft → in_progress → review → completed → published)
- **report_sections**: Individual ESRS sections (E1-E5, S1-S4, G1) with AI content
- **esg_metrics**: Quantitative ESG indicators (Scope 1/2/3, employees, etc.)
- **ai_generations**: Usage tracking for Claude API calls
- **contacts**: Contact form submissions

## ESRS Coverage
12 ESRS norms mapped in sectionTypeEnum:
- E1 Climate change, E2 Pollution, E3 Water, E4 Biodiversity, E5 Circular economy
- S1 Workforce, S2 Value chain workers, S3 Affected communities, S4 Consumers
- G1 Business conduct
- Plus: general_information, double_materiality

## TypeScript Conventions
- Strict mode enabled
- `@/` import alias for all internal imports
- Server Actions: `"use server"` directive, Zod validation at boundaries
- No `any` types — use proper generics
- `satisfies` operator for type-safe configs

## Pricing
| Plan | Price | Reports | Features |
|------|-------|---------|---------|
| Starter | Free | 1/year | E1, S1, G1 sections |
| Pro | €49/mo | 5/year | All ESRS, AI generation |
| Enterprise | €199/mo | Unlimited | Multi-entity, custom branding |
