import { db } from "@/lib/db";
import { users, subscriptions } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function getUserById(id: string) {
  return db.query.users.findFirst({
    where: eq(users.id, id),
    with: { subscription: true },
  });
}

export async function getUserByEmail(email: string) {
  return db.query.users.findFirst({
    where: eq(users.email, email),
  });
}

export async function getAllUsers() {
  return db.query.users.findMany({
    with: { subscription: true },
    orderBy: (u, { desc }) => [desc(u.createdAt)],
  });
}

export async function updateUser(
  id: string,
  data: Partial<{ name: string; company: string; jobTitle: string; role: "user" | "admin" }>
) {
  return db
    .update(users)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(users.id, id))
    .returning();
}
