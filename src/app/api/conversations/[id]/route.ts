import { and, eq } from "drizzle-orm";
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

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const session = await getSession();
  if (!session) {
    return unauthorized();
  }

  const { id } = await context.params;
  const data = await db
    .select()
    .from(conversations)
    .where(and(eq(conversations.id, id), eq(conversations.userId, session.user.id)))
    .limit(1);

  if (!data[0]) {
    return NextResponse.json({ error: "Conversation not found" }, { status: 404 });
  }

  return NextResponse.json(data[0]);
}

export async function PUT(request: Request, context: RouteContext) {
  const session = await getSession();
  if (!session) {
    return unauthorized();
  }

  const body = await request.json();
  if (!Array.isArray(body.messages)) {
    return NextResponse.json({ error: "Messages are required" }, { status: 400 });
  }

  const { id } = await context.params;
  const data = await db
    .update(conversations)
    .set({ messages: body.messages })
    .where(and(eq(conversations.id, id), eq(conversations.userId, session.user.id)))
    .returning();

  if (!data[0]) {
    return NextResponse.json({ error: "Conversation not found" }, { status: 404 });
  }

  return NextResponse.json(data[0]);
}

export async function DELETE(_request: Request, context: RouteContext) {
  const session = await getSession();
  if (!session) {
    return unauthorized();
  }

  const { id } = await context.params;
  const data = await db
    .delete(conversations)
    .where(and(eq(conversations.id, id), eq(conversations.userId, session.user.id)))
    .returning({ id: conversations.id });

  if (!data[0]) {
    return NextResponse.json({ error: "Conversation not found" }, { status: 404 });
  }

  return NextResponse.json(data[0]);
}
