import type { Message } from "@/app/hooks/useChatHandlers";
import { API_ROUTES } from "@/constants/api";
import { parseHttpError } from "@/lib/http";

export async function fetchConversations() {
  const response = await fetch(API_ROUTES.conversations);
  if (!response.ok) {
    throw await parseHttpError(response, "Failed to fetch chat history");
  }

  return (await response.json()) as Conversation[];
}

export async function fetchConversation(id: string) {
  const response = await fetch(API_ROUTES.conversation(id));
  if (!response.ok) {
    throw await parseHttpError(response, "Failed to fetch conversation");
  }

  return (await response.json()) as Conversation;
}

export async function createConversation(messages: Message[]) {
  const response = await fetch(API_ROUTES.conversations, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });

  if (!response.ok) {
    throw await parseHttpError(response, "Failed to create conversation");
  }

  return (await response.json()) as Conversation;
}

export async function updateConversation(input: { id: string; messages: Message[] }) {
  const response = await fetch(API_ROUTES.conversation(input.id), {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: input.messages }),
  });

  if (!response.ok) {
    throw await parseHttpError(response, "Failed to update conversation");
  }

  return (await response.json()) as Conversation;
}

export async function deleteConversation(id: string) {
  const response = await fetch(API_ROUTES.conversation(id), {
    method: "DELETE",
  });

  if (!response.ok) {
    throw await parseHttpError(response, "Failed to delete conversation");
  }

  return (await response.json()) as Pick<Conversation, "id">;
}
