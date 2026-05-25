#!/usr/bin/env tsx
/**
 * CSRDReport — Environment check script
 */

const vars = [
  { key: "DATABASE_URL", required: true, desc: "Neon PostgreSQL URL" },
  { key: "AUTH_SECRET", required: true, desc: "NextAuth secret (min 32 chars)" },
  { key: "AUTH_GOOGLE_ID", required: true, desc: "Google OAuth client ID" },
  { key: "AUTH_GOOGLE_SECRET", required: true, desc: "Google OAuth secret" },
  { key: "STRIPE_SECRET_KEY", required: true, desc: "Stripe secret key" },
  { key: "STRIPE_WEBHOOK_SECRET", required: true, desc: "Stripe webhook secret" },
  { key: "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY", required: true, desc: "Stripe publishable key" },
  { key: "STRIPE_PRO_MONTHLY_PRICE_ID", required: true, desc: "Stripe Pro price ID" },
  { key: "STRIPE_ENTERPRISE_MONTHLY_PRICE_ID", required: true, desc: "Stripe Enterprise price ID" },
  { key: "ANTHROPIC_API_KEY", required: true, desc: "Claude AI API key" },
  { key: "CONTACT_TO_EMAIL", required: false, desc: "Contact form recipient email" },
  { key: "RESEND_API_KEY", required: false, desc: "Resend email API key" },
];

let missing = 0;
let warnings = 0;

console.log("\n🔍 CSRDReport — Environment Check\n");

for (const v of vars) {
  const val = process.env[v.key];
  if (!val) {
    if (v.required) {
      console.log(`❌ MISSING   ${v.key.padEnd(40)} ${v.desc}`);
      missing++;
    } else {
      console.log(`⚠️  OPTIONAL  ${v.key.padEnd(40)} ${v.desc}`);
      warnings++;
    }
  } else {
    const display = val.length > 20 ? val.substring(0, 8) + "..." : val;
    console.log(`✅ SET       ${v.key.padEnd(40)} ${display}`);
  }
}

console.log(`\n${missing === 0 ? "✅ All required vars set!" : `❌ ${missing} required vars missing`}`);
if (warnings > 0) console.log(`⚠️  ${warnings} optional vars not set (email delivery may be limited)`);
console.log();
if (missing > 0) process.exit(1);
