import { ChatHistoryProps as UseHistoryClickProps } from "@/components/ChatHistory";

const useHistoryClick = ({ dispatch }: UseHistoryClickProps) => {
  const handleHistoryClick = async (conversationId: string) => {
    dispatch({ type: "SET_LOADING_MESSAGES", payload: true });
    try {
      const response = await fetch(`/api/conversations/${conversationId}`);
      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error ?? "Failed to fetch conversation");
      }
      const data = (await response.json()) as Conversation;
      dispatch({
        type: "SET_CHAT_STATE",
        payload: {
          conversationId: data.id,
          messages: data.messages,
          userId: data.userId,
        },
      });
    } catch (e) {
      const error = e as Error;

      dispatch({
        type: "SET_ERROR",
        payload: { message: error.message, isError: true },
      });
    } finally {
      dispatch({ type: "SET_LOADING_MESSAGES", payload: false });
    }
  };
  return { handleHistoryClick };
};
export default useHistoryClick;
