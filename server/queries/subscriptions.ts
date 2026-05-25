import { db } from "@/lib/db";
import { subscriptions } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function getSubscriptionByUserId(userId: string) {
  return db.query.subscriptions.findFirst({
    where: eq(subscriptions.userId, userId),
  });
}

export async function upsertSubscription(data: {
  userId: string;
  stripeSubscriptionId?: string;
  stripePriceId?: string;
  stripeCurrentPeriodEnd?: Date;
  status?: "active" | "canceled" | "incomplete" | "incomplete_expired" | "past_due" | "trialing" | "unpaid";
  plan: "free" | "pro" | "enterprise";
  reportsLimit: number;
}) {
  const existing = await getSubscriptionByUserId(data.userId);
  if (existing) {
    return db
      .update(subscriptions)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(subscriptions.userId, data.userId))
      .returning();
  }
  return db.insert(subscriptions).values(data).returning();
}
