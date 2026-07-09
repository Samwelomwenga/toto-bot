import { desc, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

import { db } from "@/db";
import { conversations } from "@/db/schema";
import { auth } from "@/lib/auth";

export const runtime = "nodejs";

const unauthorized = () =>
  NextResponse.json({ error: "Unauthorized" }, { status: 401 });

const getSession = async () =>
  auth.api.getSession({
    headers: await headers(),
  });

export async function GET() {
  const session = await getSession();
  if (!session) {
    return unauthorized();
  }

  const data = await db
    .select()
    .from(conversations)
    .where(eq(conversations.userId, session.user.id))
    .orderBy(desc(conversations.createdAt));

  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return unauthorized();
  }

  const body = await request.json();
  if (!Array.isArray(body.messages)) {
    return NextResponse.json({ error: "Messages are required" }, { status: 400 });
  }

  const data = await db
    .insert(conversations)
    .values({
      userId: session.user.id,
      messages: body.messages,
    })
    .returning();

  return NextResponse.json(data[0], { status: 201 });
}
