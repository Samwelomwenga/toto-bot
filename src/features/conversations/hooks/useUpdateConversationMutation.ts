import { useMutation } from "@tanstack/react-query";

import { conversationMutations } from "../queries";

export function useUpdateConversationMutation() {
  return useMutation(conversationMutations.update());
}
