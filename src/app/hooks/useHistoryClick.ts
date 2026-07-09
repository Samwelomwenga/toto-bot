import { useLoadConversationMutation } from "@/features/conversations/hooks/useLoadConversationMutation";

type UseHistoryClickProps = {
  onSelectConversation: (conversation: Conversation) => void;
};

const useHistoryClick = ({ onSelectConversation }: UseHistoryClickProps) => {
  const { mutateAsync: loadConversation, isPending, error } = useLoadConversationMutation();

  const handleHistoryClick = async (conversationId: string) => {
    const conversation = await loadConversation(conversationId);
    onSelectConversation(conversation);
  };

  return { handleHistoryClick, loading: isPending, error };
};

export default useHistoryClick;
