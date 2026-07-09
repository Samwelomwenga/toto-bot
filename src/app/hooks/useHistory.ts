import { useConversationsQuery } from "@/features/conversations/hooks/useConversationsQuery";

type HistoryState = {
  loading: boolean;
  error: { message: string; isError: boolean } | null;
  history: Conversation[];
};
function useHistory() {
  const query = useConversationsQuery();

  return {
    loading: query.isPending,
    error: query.error
      ? { message: query.error.message, isError: true }
      : null,
    history: query.data ?? [],
  } satisfies HistoryState;
}

export default useHistory;
