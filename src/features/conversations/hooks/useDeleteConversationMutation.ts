import { useMutation } from "@tanstack/react-query";

import { conversationMutations } from "../queries";

export function useDeleteConversationMutation() {
  return useMutation(conversationMutations.delete());
}
