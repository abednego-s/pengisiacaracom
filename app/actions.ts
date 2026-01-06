"use server";

import { db } from "@/db";
import { account, talents } from "@/db/schema";
import { auth } from "@/lib/auth";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";

export async function createTalent() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error("Unauthorized");
  }

  await db.insert(talents).values({
    userId: session.user.id,
  });

  await db
    .update(account)
    .set({
      role: "talent",
    })
    .where(eq(account.userId, session.user.id));
}
