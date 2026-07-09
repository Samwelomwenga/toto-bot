import { useConversationsQuery } from "@/features/conversations/hooks/useConversation";
import History from "./History";

export type ChatHistoryProps = {
  onSelectConversation: (conversation: Conversation) => void;
};

function ChatHistory({ onSelectConversation }: ChatHistoryProps) {
  const { data: history = [], isPending, error } = useConversationsQuery();
  return (
    <div className=" fixed top-20 left-4 bottom-20 w-64 md:w-60 p-3">
      <h2 className="text-center text-yellow-green dark:text-bright-orange text-lg font-bold">Chat History</h2>
      <div className="overflow-y-auto">
        {error ? (
          <p className="text-center text-sm text-red-400">{error.message}</p>
        ) : history.length ? (
          history.map((chat) => (
            <History
              key={chat.id}
              conversationId={chat.id}
              messages={chat.messages}
              onSelectConversation={onSelectConversation}
            />
          ))
        ) : 
          isPending?<p className="text-center">Loading...</p>:<p className="text-center ">No chat history</p>
        }
      </div>
    </div>
  );
}

export default ChatHistory;
