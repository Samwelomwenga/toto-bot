import { queryOptions } from "@tanstack/react-query";

import {
  createConversation,
  deleteConversation,
  fetchConversation,
  fetchConversations,
  updateConversation,
} from "./api";
import type { Message } from "./types";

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
  }),
  update: () => ({
    mutationKey: conversationQueries.all(),
    mutationFn: updateConversation,
  }),
  delete: () => ({
    mutationKey: conversationQueries.all(),
    mutationFn: deleteConversation,
  }),
  load: () => ({
    mutationKey: [...conversationQueries.all(), "load"] as const,
    mutationFn: fetchConversation,
  }),
};

export type CreateConversationVariables = Message[];
export type UpdateConversationVariables = { id: string; messages: Message[] };
export type DeleteConversationVariables = string;
