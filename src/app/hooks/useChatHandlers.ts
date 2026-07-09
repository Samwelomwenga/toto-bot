import { ChangeEvent, FormEvent, useEffect, useEffectEvent, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import type { UIMessage } from "ai";
import { API_ROUTES } from "@/constants/api";
import {
  useCreateConversationMutation,
  useUpdateConversationMutation,
} from "@/features/conversations/hooks/useConversation";
import type { Message } from "@/features/conversations/types";

export type { Message } from "@/features/conversations/types";

const getMessageText = (message: UIMessage) =>
  message.parts
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("\n");

const toStoredMessage = (message: UIMessage): Message => ({
  id: message.id,
  role: message.role,
  content: getMessageText(message),
});

export type ChatState = {
  conversationId: string | null;
  messages: Message[];
  userId?: string;
  loadingMessages: boolean;
  error: { message: string; isError: boolean } | null;
};

function useChatHandlers() {
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [storedMessages, setStoredMessages] = useState<Message[]>([]);
  const [userId, setUserId] = useState<string>();
  const [error, setError] = useState<ChatState["error"]>(null);
  const [input, setInput] = useState("");
  const { mutate: createConversation, isPending: isCreatingConversation } =
    useCreateConversationMutation();
  const { mutate: updateConversation, isPending: isUpdatingConversation } =
    useUpdateConversationMutation();
  const { messages, sendMessage } = useChat({
    transport: new DefaultChatTransport({
      api: API_ROUTES.chat,
    }),
  });

  const persistMessages = useEffectEvent((chatMessages: Message[]) => {
    setError(null);

    if (conversationId) {
      updateConversation(
        {
          id: conversationId,
          messages: chatMessages,
        },
        {
          onSuccess: (conversation) => {
            setStoredMessages(conversation.messages);
          },
          onError: (caughtError) => {
            setError({ message: caughtError.message, isError: true });
          },
        }
      );
      return;
    }

    createConversation(chatMessages, {
      onSuccess: (conversation) => {
        setConversationId(conversation.id);
        setStoredMessages(conversation.messages);
        setUserId(conversation.userId);
      },
      onError: (caughtError) => {
        setError({ message: caughtError.message, isError: true });
      },
    });
  });

  const handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setInput(event.target.value);
  };

  const handleChatSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    const text = input.trim();
    if (!text) {
      return;
    }

    setInput("");
    await sendMessage({
      role: "user",
      parts: [{ type: "text", text }],
    });
  };

  const selectConversation = (conversation: Conversation) => {
    setConversationId(conversation.id);
    setStoredMessages(conversation.messages);
    setUserId(conversation.userId);
    setError(null);
  };

  useEffect(() => {
    if (messages.length > 0) {
      const timeoutId = window.setTimeout(() => {
        persistMessages(messages.map(toStoredMessage));
      }, 1000);

      return () => window.clearTimeout(timeoutId);
    }
  }, [messages]);

  return {
    chatState: {
      conversationId,
      messages: storedMessages,
      userId,
      loadingMessages: isCreatingConversation || isUpdatingConversation,
      error,
    } satisfies ChatState,
    handleChatSubmit,
    handleInputChange,
    input,
    selectConversation,
  };
}

export default useChatHandlers;
