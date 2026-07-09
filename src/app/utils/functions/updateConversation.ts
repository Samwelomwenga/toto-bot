import { Message } from "@/app/hooks/useChatHandlers";

const updateConversation = async (messages: Message[], currentConversationId: string) => {
  const response = await fetch(`/api/conversations/${currentConversationId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error ?? "Failed to update conversation");
  }

  return (await response.json()) as Conversation;
};
export default updateConversation;
