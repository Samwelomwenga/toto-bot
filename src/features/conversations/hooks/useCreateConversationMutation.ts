import { useMutation } from "@tanstack/react-query";

import { conversationMutations } from "../queries";

export function useCreateConversationMutation() {
  return useMutation(conversationMutations.create());
}
