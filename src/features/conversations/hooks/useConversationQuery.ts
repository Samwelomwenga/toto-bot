import { useQuery } from "@tanstack/react-query";

import { conversationQueries } from "../queries";

export function useConversationQuery(id: string | null) {
  return useQuery({
    ...conversationQueries.detail(id ?? ""),
    enabled: Boolean(id),
  });
}
