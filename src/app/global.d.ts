import type { StoredMessage } from "@/db/schema";

declare global {
  type Conversation = {
    id: string;
    userId: string;
    messages: StoredMessage[];
    createdAt: string;
    updatedAt: string;
  };
}
