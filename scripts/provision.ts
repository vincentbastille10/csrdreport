#!/usr/bin/env tsx
/**
 * CSRDReport — Auto-provisioning script
 * Creates: GitHub repo, Neon DB, Vercel project, Stripe products
 */

const APP_NAME = "csrdreport";
const APP_DISPLAY_NAME = "CSRDReport";

async function checkEnv() {
  const required = ["GITHUB_TOKEN", "VERCEL_TOKEN", "NEON_API_KEY"];
  const missing = required.filter((k) => !process.env[k]);
  if (missing.length > 0) {
    console.error(`Missing env vars: ${missing.join(", ")}`);
    console.error("Set them in .env.local before running provision");
    process.exit(1);
  }
}

async function createGitHubRepo() {
  console.log("Creating GitHub repository...");
  const org = process.env.GITHUB_ORG;
  const endpoint = org
    ? `https://api.github.com/orgs/${org}/repos`
    : "https://api.github.com/user/repos";

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `token ${process.env.GITHUB_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: APP_NAME,
      description: `${APP_DISPLAY_NAME} — CSRD compliance reporting platform`,
      private: true,
      auto_init: false,
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    if (data.errors?.[0]?.message?.includes("already exists")) {
      console.log("GitHub repo already exists, skipping...");
      return `https://github.com/${org ?? data.full_name?.split("/")[0] ?? "user"}/${APP_NAME}`;
    }
    throw new Error(`GitHub error: ${JSON.stringify(data)}`);
  }
  console.log(`✅ GitHub repo created: ${data.html_url}`);
  return data.html_url as string;
}

async function createNeonProject() {
  console.log("Creating Neon PostgreSQL database...");
  const res = await fetch("https://console.neon.tech/api/v2/projects", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.NEON_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      project: {
        name: APP_NAME,
        region_id: "aws-eu-west-1",
        pg_version: 16,
      },
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`Neon error: ${JSON.stringify(data)}`);
  const connUri = data.connection_uris?.[0]?.connection_uri;
  console.log(`✅ Neon project created: ${data.project?.id}`);
  console.log(`📌 Add to .env.local: DATABASE_URL=${connUri}`);
  return connUri as string;
}

async function createVercelProject(repoUrl: string) {
  console.log("Creating Vercel project...");
  const res = await fetch("https://api.vercel.com/v10/projects", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.VERCEL_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: APP_NAME,
      framework: "nextjs",
      gitRepository: {
        type: "github",
        repo: repoUrl.replace("https://github.com/", ""),
      },
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    console.warn(`Vercel warning: ${JSON.stringify(data)}`);
    return;
  }
  console.log(`✅ Vercel project: https://${APP_NAME}.vercel.app`);
}

async function createStripeProducts() {
  if (!process.env.STRIPE_SECRET_KEY) {
    console.log("⚠️  STRIPE_SECRET_KEY not set, skipping Stripe setup");
    return;
  }
  console.log("Creating Stripe products and prices...");

  async function stripePost(path: string, body: Record<string, string>) {
    const params = new URLSearchParams(body);
    const res = await fetch(`https://api.stripe.com/v1${path}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    });
    return res.json();
  }

  const proProd = await stripePost("/products", {
    name: "CSRDReport Pro",
    description: "5 rapports CSRD/an, toutes sections ESRS, génération IA",
  });
  const proPrice = await stripePost("/prices", {
    product: proProd.id,
    unit_amount: "4900",
    currency: "eur",
    "recurring[interval]": "month",
    nickname: "Pro mensuel",
  });

  const entProd = await stripePost("/products", {
    name: "CSRDReport Enterprise",
    description: "Rapports illimités, multi-entités, support dédié",
  });
  const entPrice = await stripePost("/prices", {
    product: entProd.id,
    unit_amount: "19900",
    currency: "eur",
    "recurring[interval]": "month",
    nickname: "Enterprise mensuel",
  });

  console.log(`✅ Stripe products created`);
  console.log(`📌 Add to .env.local: STRIPE_PRO_MONTHLY_PRICE_ID=${proPrice.id}`);
  console.log(`📌 Add to .env.local: STRIPE_ENTERPRISE_MONTHLY_PRICE_ID=${entPrice.id}`);
}

async function main() {
  console.log(`\n🚀 Provisioning ${APP_DISPLAY_NAME}...\n`);
  try {
    const repoUrl = await createGitHubRepo();
    const dbUrl = await createNeonProject();
    await createVercelProject(repoUrl);
    await createStripeProducts();
    console.log("\n✅ Provisioning complete!");
    console.log("\nNext steps:");
    console.log("1. Fill in .env.local with the values above");
    console.log("2. Run: npm run db:push");
    console.log("3. Run: npm run db:seed");
    console.log("4. git init && git remote add origin <github-url>");
    console.log("5. git push -u origin main");
  } catch (err) {
    console.error("Provisioning failed:", err);
    process.exit(1);
  }
}

main();
