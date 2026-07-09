import { MdOutlineDeleteForever } from "react-icons/md";
import { Slide, toast } from "react-toastify";
import { ChatHistoryProps } from "./ChatHistory";
import { useDeleteConversationMutation, useLoadConversationMutation } from "@/features/conversations/hooks/useConversation";
import type { Message } from "@/features/conversations/types";

type HistoryProps = {
  conversationId: string;
  messages: Message[];
} & Pick<ChatHistoryProps, "onSelectConversation">;
function History({
  conversationId,
  messages,
  onSelectConversation,
}: HistoryProps) {
  const { mutate: loadConversation } = useLoadConversationMutation();
  const { mutate: deleteConversation } = useDeleteConversationMutation();

  const handleHistoryClick = () => {
    loadConversation(conversationId, {
      onSuccess: onSelectConversation,
    });
  };

  const handleDeleteHistory = () => {
    deleteConversation(conversationId, {
      onSuccess: () => {
        toast.success("History Deleted Successfully", {
          position: "top-center",
          autoClose: 2000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
          transition: Slide,
        });
      },
    });
  };

  return (
    <div className="p-2 border-b-2 border-yellow-green dark:border-bright-orange hover:cursor-pointer flex justify-between">
      <div className=" w-11/12" onClick={handleHistoryClick}>
        <p className=" text-xs whitespace-nowrap overflow-x-hidden overflow-ellipsis">
          {messages[0]?.content}
        </p>
      </div>
      <MdOutlineDeleteForever
        onClick={handleDeleteHistory}
      />
    </div>
  );
}

export default History;
