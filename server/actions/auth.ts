"use server";

import { signIn, signOut } from "@/lib/auth";
import { db } from "@/lib/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const profileSchema = z.object({
  name: z.string().min(2).max(100),
  company: z.string().max(200).optional(),
  jobTitle: z.string().max(100).optional(),
});

export async function signInWithGoogle() {
  await signIn("google", { redirectTo: "/dashboard" });
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}

export async function updateProfile(formData: FormData): Promise<void> {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Not authenticated");

  const validated = profileSchema.safeParse({
    name: formData.get("name"),
    company: formData.get("company"),
    jobTitle: formData.get("jobTitle"),
  });

  if (!validated.success) return;

  await db
    .update(users)
    .set({ ...validated.data, updatedAt: new Date() })
    .where(eq(users.id, session.user.id));

  revalidatePath("/settings");
}
