import Stripe from "stripe";

const stripeKey = process.env.STRIPE_SECRET_KEY || "sk_test_placeholder";

export const stripe = new Stripe(stripeKey, {
  apiVersion: "2025-02-24.acacia",
  typescript: true,
});

export const PLANS = {
  free: {
    name: "Starter",
    price: 0,
    priceId: null,
    reportsLimit: 1,
    features: [
      "1 rapport CSRD / an",
      "Sections de base (E1, S1, G1)",
      "Export PDF",
      "Assistance par email",
    ],
  },
  pro: {
    name: "Pro",
    price: 49,
    priceId: process.env.STRIPE_PRO_MONTHLY_PRICE_ID,
    reportsLimit: 5,
    features: [
      "5 rapports CSRD / an",
      "Toutes les sections ESRS",
      "Génération IA illimitée",
      "Double matérialité assistée",
      "Export PDF + Word",
      "Support prioritaire",
    ],
  },
  enterprise: {
    name: "Enterprise",
    price: 199,
    priceId: process.env.STRIPE_ENTERPRISE_MONTHLY_PRICE_ID,
    reportsLimit: 999,
    features: [
      "Rapports illimités",
      "Multi-entités / Groupe",
      "Marque personnalisée",
      "Intégration API",
      "Gestionnaire de compte dédié",
      "Audit & validation externe",
    ],
  },
} as const;
