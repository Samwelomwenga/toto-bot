import { customType, jsonb, pgTable, serial, text, timestamp, uuid } from "drizzle-orm/pg-core";

export type StoredMessage = {
  id: string;
  role: string;
  content: string;
};

const vector = customType<{ data: string }>({
  dataType: () => "vector(768)",
});

export const conversations = pgTable("conversations", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id").notNull(),
  messages: jsonb("messages").$type<StoredMessage[]>().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});

export const documents = pgTable("documents", {
  id: serial("id").primaryKey(),
  content: text("content"),
  embedding: vector("embedding"),
});
