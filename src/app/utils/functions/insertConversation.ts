import { Message } from "@/app/hooks/useChatHandlers";

const insertConversation = async (messages: Message[]) => {
  if (messages.length === 0) {
    return;
  }

  const response = await fetch("/api/conversations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error ?? "Failed to create conversation");
  }

  return (await response.json()) as Conversation;
};
export default insertConversation;
