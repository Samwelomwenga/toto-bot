import { Slide, toast } from "react-toastify";
import { useDeleteConversationMutation } from "@/features/conversations/hooks/useDeleteConversationMutation";

function useDeleteHistory() {
  const deleteConversation = useDeleteConversationMutation();

  const handleDeleteHistory = async (conversationId: string) => {
    try {
      await deleteConversation.mutateAsync(conversationId);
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
    } catch (e) {
      toast.error("An Error Occurred While Deleting History", {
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
    }
  };
  return { handleDeleteHistory };
}

export default useDeleteHistory;
