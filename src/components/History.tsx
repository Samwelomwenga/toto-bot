import { MdOutlineDeleteForever } from "react-icons/md";
import { Message } from "@/app/hooks/useChatHandlers";
import { ChatHistoryProps } from "./ChatHistory";
import useHistoryClick from "@/app/hooks/useHistoryClick";
import useDeleteHistory from "@/app/hooks/useDeleteHistory";

type HistoryProps = {
  conversationId: string;
  messages: Message[];
} & ChatHistoryProps;
function History({
  conversationId,
  messages,
  chatState,
  dispatch,
}: HistoryProps) {
  const { handleHistoryClick } = useHistoryClick({ chatState, dispatch });
  const { handleDeleteHistory } = useDeleteHistory();
  return (
    <div className="p-2 border-b-2 border-yellow-green dark:border-bright-orange hover:cursor-pointer flex justify-between">
      <div className=" w-11/12" onClick={() => handleHistoryClick(conversationId)}>
        <p className=" text-xs whitespace-nowrap overflow-x-hidden overflow-ellipsis">
          {messages[0]?.content}
        </p>
      </div>
      <MdOutlineDeleteForever
        onClick={() => handleDeleteHistory(conversationId)}
      />
    </div>
  );
}

export default History;
