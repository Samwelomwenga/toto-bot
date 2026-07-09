import { QueryCache, QueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { isServerError, shouldRetry } from "./http";

export const createQueryClient = () => {
  return new QueryClient({
    queryCache: new QueryCache({
      onError: (error, query) => {
        if (query.state.data !== undefined) {
          toast.error(error.message);
        }
      },
    }),
    defaultOptions: {
      queries: {
        staleTime: 2 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
        retry: shouldRetry,
        retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
        throwOnError: isServerError,
        refetchOnWindowFocus: false,
      },
      mutations: {
        retry: false,
        throwOnError: isServerError,
      },
    },
  });
};
