import { queryOptions, type QueryKey } from "@tanstack/react-query";

import type { Message } from "@/app/hooks/useChatHandlers";
import {
  createConversation,
  deleteConversation,
  fetchConversation,
  fetchConversations,
  updateConversation,
} from "./api";

const conversationKeys = {
  all: () => ["conversations"] as const,
  lists: () => [...conversationKeys.all(), "list"] as const,
  details: () => [...conversationKeys.all(), "detail"] as const,
};

export const conversationQueries = {
  all: conversationKeys.all,
  lists: conversationKeys.lists,
  list: () =>
    queryOptions({
      queryKey: conversationKeys.lists(),
      queryFn: fetchConversations,
    }),
  details: conversationKeys.details,
  detail: (id: string) =>
    queryOptions({
      queryKey: [...conversationKeys.details(), id] as const,
      queryFn: () => fetchConversation(id),
    }),
};

export const conversationMutations = {
  create: () => ({
    mutationKey: conversationQueries.all(),
    mutationFn: createConversation,
    meta: conversationMutationMeta(),
  }),
  update: () => ({
    mutationKey: conversationQueries.all(),
    mutationFn: updateConversation,
    meta: conversationMutationMeta(),
  }),
  delete: () => ({
    mutationKey: conversationQueries.all(),
    mutationFn: deleteConversation,
    meta: conversationMutationMeta(),
  }),
  load: () => ({
    mutationKey: [...conversationQueries.all(), "load"] as const,
    mutationFn: fetchConversation,
  }),
};

export type CreateConversationVariables = Message[];
export type UpdateConversationVariables = { id: string; messages: Message[] };
export type DeleteConversationVariables = string;

function conversationMutationMeta(): { invalidates: QueryKey[] } {
  return {
    invalidates: [conversationQueries.lists()],
  };
}
