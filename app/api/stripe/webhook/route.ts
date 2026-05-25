import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import type Stripe from "stripe";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const { stripe } = await import("@/lib/stripe");
  const { db } = await import("@/lib/db");
  const { subscriptions } = await import("@/db/schema");

  const body = await req.text();
  const signature = req.headers.get("stripe-signature")!;

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const planLimits: Record<string, { plan: "pro" | "enterprise"; reportsLimit: number }> = {
    [process.env.STRIPE_PRO_MONTHLY_PRICE_ID!]: { plan: "pro", reportsLimit: 5 },
    [process.env.STRIPE_ENTERPRISE_MONTHLY_PRICE_ID!]: { plan: "enterprise", reportsLimit: 999 },
  };

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const userId = session.metadata?.userId;
    const plan = session.metadata?.plan as "pro" | "enterprise";
    if (!userId || !plan) return NextResponse.json({ received: true });

    const sub = await stripe.subscriptions.retrieve(session.subscription as string);
    const priceId = sub.items.data[0].price.id;
    const limits = planLimits[priceId] ?? { plan: "pro", reportsLimit: 5 };

    const existing = await db.query.subscriptions.findFirst({
      where: eq(subscriptions.userId, userId),
    });

    if (existing) {
      await db.update(subscriptions).set({
        stripeSubscriptionId: sub.id,
        stripePriceId: priceId,
        stripeCurrentPeriodEnd: new Date(sub.current_period_end * 1000),
        status: "active",
        plan: limits.plan,
        reportsLimit: limits.reportsLimit,
        updatedAt: new Date(),
      }).where(eq(subscriptions.userId, userId));
    } else {
      await db.insert(subscriptions).values({
        userId,
        stripeSubscriptionId: sub.id,
        stripePriceId: priceId,
        stripeCurrentPeriodEnd: new Date(sub.current_period_end * 1000),
        status: "active",
        plan: limits.plan,
        reportsLimit: limits.reportsLimit,
      });
    }
  }

  if (event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") {
    const sub = event.data.object as Stripe.Subscription;
    const userId = sub.metadata?.userId;
    if (!userId) return NextResponse.json({ received: true });

    const priceId = sub.items.data[0].price.id;
    const limits = planLimits[priceId] ?? { plan: "free" as const, reportsLimit: 1 };
    const isCanceled = event.type === "customer.subscription.deleted";

    await db.update(subscriptions).set({
      stripePriceId: priceId,
      stripeCurrentPeriodEnd: new Date(sub.current_period_end * 1000),
      status: isCanceled ? "canceled" : (sub.status as "active" | "past_due" | "trialing"),
      plan: isCanceled ? "free" : limits.plan,
      reportsLimit: isCanceled ? 1 : limits.reportsLimit,
      updatedAt: new Date(),
    }).where(eq(subscriptions.stripeSubscriptionId, sub.id));
  }

  return NextResponse.json({ received: true });
}
