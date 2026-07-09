import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Slide, toast } from "react-toastify";

import { conversationMutations, conversationQueries } from "../queries";

const toastOptions = {
  position: "top-center" as const,
  autoClose: 2000,
  hideProgressBar: true,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  progress: undefined,
  theme: "colored" as const,
  transition: Slide,
};

export function useConversationsQuery() {
  return useQuery(conversationQueries.list());
}

export function useConversationQuery(id: string | null) {
  return useQuery({
    ...conversationQueries.detail(id ?? ""),
    enabled: Boolean(id),
  });
}

export function useCreateConversationMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    ...conversationMutations.create(),
    onSuccess: (conversation) => {
      queryClient.setQueryData(conversationQueries.detail(conversation.id).queryKey, conversation);
      queryClient.invalidateQueries({ queryKey: conversationQueries.lists() });
    },
    onError: (error) => {
      toast.error(error.message, toastOptions);
    },
  });
}

export function useUpdateConversationMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    ...conversationMutations.update(),
    onSuccess: (conversation) => {
      queryClient.setQueryData(conversationQueries.detail(conversation.id).queryKey, conversation);
      queryClient.invalidateQueries({ queryKey: conversationQueries.lists() });
    },
    onError: (error) => {
      toast.error(error.message, toastOptions);
    },
  });
}

export function useDeleteConversationMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    ...conversationMutations.delete(),
    onSuccess: (conversation) => {
      queryClient.removeQueries({ queryKey: conversationQueries.detail(conversation.id).queryKey });
      queryClient.invalidateQueries({ queryKey: conversationQueries.lists() });
    },
    onError: (error) => {
      toast.error(error.message, toastOptions);
    },
  });
}

export function useLoadConversationMutation() {
  return useMutation({
    ...conversationMutations.load(),
    onError: (error) => {
      toast.error(error.message, toastOptions);
    },
  });
}
