# CSRDReport

**La plateforme IA pour générer des rapports CSRD conformes à la directive européenne 2022/2464/UE.**

CSRDReport aide les entreprises à produire leurs rapports de durabilité (ESRS) en quelques jours au lieu de plusieurs mois, grâce à l'intelligence artificielle Claude.

## Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Configurer les variables d'environnement
cp .env.example .env.local
# Remplir DATABASE_URL, AUTH_SECRET, AUTH_GOOGLE_*, STRIPE_*, ANTHROPIC_API_KEY

# 3. Pousser le schéma DB
npm run db:push

# 4. Seeder les données de demo
npm run db:seed

# 5. Lancer le serveur de dev
npm run dev
```

## Stack technique

| Composant | Technologie |
|-----------|-------------|
| Framework | Next.js 15 App Router |
| Base de données | Neon PostgreSQL + Drizzle ORM |
| Authentification | NextAuth v5 + Google OAuth |
| Paiements | Stripe (abonnements) |
| IA | Anthropic Claude (claude-sonnet-4-6) |
| UI | Tailwind CSS + Radix UI |
| Déploiement | Vercel |

## Variables d'environnement

Voir `.env.example` pour la liste complète des variables nécessaires.

Variables critiques :
- `DATABASE_URL` — Neon PostgreSQL connection string
- `AUTH_SECRET` — NextAuth secret (32+ caractères)
- `AUTH_GOOGLE_ID` + `AUTH_GOOGLE_SECRET` — Google OAuth credentials
- `STRIPE_SECRET_KEY` + `STRIPE_WEBHOOK_SECRET` — Stripe
- `ANTHROPIC_API_KEY` — Clé API Claude

## Structure du projet

```
app/                    Next.js App Router pages
components/             Composants UI réutilisables
lib/                    Clients (DB, Auth, Stripe, AI)
server/                 Server Actions + DB queries
db/                     Schéma + migrations + seed
types/                  Types TypeScript partagés
scripts/                Scripts de provisionnement
workflows/              Prompts IA + procédures
```

## Plans et tarification

- **Starter** (Gratuit) — 1 rapport/an, sections E1/S1/G1
- **Pro** (49€/mois) — 5 rapports/an, toutes sections ESRS, génération IA
- **Enterprise** (199€/mois) — Illimité, multi-entités, support dédié

## Conformité CSRD

Couvre les 12 normes ESRS :
- E1 Changement climatique, E2 Pollution, E3 Eau, E4 Biodiversité, E5 Économie circulaire
- S1 Main-d'œuvre, S2 Chaîne de valeur, S3 Communautés, S4 Consommateurs
- G1 Gouvernance
- Double matérialité (EFRAG methodology)

## Licence

Propriétaire — Tous droits réservés CSRDReport
