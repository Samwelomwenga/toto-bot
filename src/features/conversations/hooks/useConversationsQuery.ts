import { useQuery } from "@tanstack/react-query";

import { conversationQueries } from "../queries";

export function useConversationsQuery() {
  return useQuery(conversationQueries.list());
}
