import { useEffect, useState } from "react";
import { Slide, toast } from "react-toastify";

type HistoryState = {
  loading: boolean;
  error: { message: string; isError: boolean } | null;
  history: Conversation[];
};
function useHistory() {
  const [historyState, setHistorySate] = useState<HistoryState>({
    loading: false,
    error: null,
    history: [],
  });
  useEffect(() => {
    const getChatHistory = async () => {
      try {
        setHistorySate((prevState) => ({ ...prevState, loading: true }));
        const response = await fetch("/api/conversations");
        if (!response.ok) {
          const body = (await response.json().catch(() => null)) as { error?: string } | null;
          throw new Error(body?.error ?? "Failed to fetch chat history");
        }
        const data = (await response.json()) as Conversation[];
        setHistorySate((prevState) => ({ ...prevState, history: data }));
      } catch (e) {
        const error = e as Error;
        setHistorySate((prevState) => ({
          ...prevState,
          error: { message: error.message, isError: true },
        }));
        toast.error("An Error Occurred", {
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
      } finally {
        setHistorySate((prevState) => ({ ...prevState, loading: false }));
      }
    };
    getChatHistory();
  }, []);

  return historyState;
}

export default useHistory;
