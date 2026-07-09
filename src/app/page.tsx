"use client";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import type { UIMessage } from "ai";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useClickAway } from "@uidotdev/usehooks";
import Header from "@/components/Header";
import Chat from "../components/chat";
import Menu from "@/components/Menu";
import ChatHistory from "@/components/ChatHistory";
import Logo from "@/components/Logo";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { API_ROUTES } from "@/constants/api";
import {
  useCreateConversationMutation,
  useUpdateConversationMutation,
} from "@/features/conversations/hooks/useConversation";
import type { Message } from "@/features/conversations/types";

export const runtime = "nodejs";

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

const toUiMessage = (message: Message): UIMessage => ({
  id: message.id,
  role: message.role as UIMessage["role"],
  parts: [{ type: "text", text: message.content }],
});

export default function Page() {
  const [isOpen, setIsOpen] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const skipNextPersistRef = useRef(false);
  const { mutate: createConversation, isPending: isCreatingConversation } =
    useCreateConversationMutation();
  const { mutate: updateConversation, isPending: isUpdatingConversation } =
    useUpdateConversationMutation();
  const { messages, sendMessage, setMessages } = useChat({
    transport: new DefaultChatTransport({
      api: API_ROUTES.chat,
    }),
  });
  const toggle = () => setIsOpen(true);
  const ref = useClickAway(() => {
    if (isOpen) {
      setIsOpen(false);
    }
  }) as React.MutableRefObject<HTMLElement>;

  const persistedMessages = messages.map(toStoredMessage);
  const loadingMessages = isCreatingConversation || isUpdatingConversation;

  const persistChatMessages = useEffectEvent((chatMessages: Message[]) => {
    if (conversationId) {
      updateConversation(
        {
          id: conversationId,
          messages: chatMessages,
        },
        {
          onSuccess: (conversation) => setConversationId(conversation.id),
        }
      );
      return;
    }

    createConversation(chatMessages, {
      onSuccess: (conversation) => setConversationId(conversation.id),
    });
  });

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setInput(event.target.value);
  };

  const handleChatSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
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
    skipNextPersistRef.current = true;
    setConversationId(conversation.id);
    setMessages(conversation.messages.map(toUiMessage));
  };

  useEffect(() => {
    if (messages.length > 0) {
      if (skipNextPersistRef.current) {
        skipNextPersistRef.current = false;
        return;
      }

      const timeoutId = window.setTimeout(() => {
        persistChatMessages(messages.map(toStoredMessage));
      }, 1000);

      return () => window.clearTimeout(timeoutId);
    }
  }, [messages]);

  return (
    <>
      <ToastContainer />
      <main className=" min-h-svh w-full bg-gray-300 dark:bg-ebony bg-cover bottom-0 md:grid grid-cols-6 md:grid-rows-1 h-full">
        <ThemeSwitcher isHomeLarge={true} />
        <Header isOpen={isOpen} toggle={toggle}  />
        <Menu isOpen={isOpen} ref={ref}>
          <ChatHistory onSelectConversation={selectConversation} />
        </Menu>
        {persistedMessages.length ? (
          <div className="hidden md:block lg:pl-14">
            <Logo />
          </div>
        ) : null}
        <Chat
          messages={persistedMessages}
          loadingMessages={loadingMessages}
          handleChatSubmit={handleChatSubmit}
          handleInputChange={handleInputChange}
          input={input}
        />
      </main>
    </>
  );
}
