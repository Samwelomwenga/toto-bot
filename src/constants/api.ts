export const API_ROUTES = {
  chat: "/api/chat",
  conversations: "/api/conversations",
  conversation: (id: string) => `/api/conversations/${id}`,
} as const;
