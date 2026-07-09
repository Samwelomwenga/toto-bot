import { useMutation } from "@tanstack/react-query";

import { conversationMutations } from "../queries";

export function useLoadConversationMutation() {
  return useMutation(conversationMutations.load());
}
