import { pgTable, text, serial, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// We can keep a history of sessions if needed, 
// but primarily this app relies on real-time WebSocket state.
export const sessions = pgTable("sessions", {
  id: serial("id").primaryKey(),
  username: text("username").notNull(),
  userId: text("user_id").notNull(),
  connectedAt: timestamp("connected_at").defaultNow(),
  disconnectedAt: timestamp("disconnected_at"),
});

export const insertSessionSchema = createInsertSchema(sessions).omit({ 
  id: true, 
  connectedAt: true,
  disconnectedAt: true 
});

export type Session = typeof sessions.$inferSelect;
export type InsertSession = z.infer<typeof insertSessionSchema>;

// WebSocket Types
export interface RobloxClient {
  username: string;
  userId: string;
  status: 'online' | 'offline';
  lastPing: number;
}

export type WsMessageType = 
  | 'identify' 
  | 'ping' 
  | 'clients_update';

export interface WsMessage {
  type: WsMessageType;
  payload?: any;
}

export interface IdentifyPayload {
  username: string;
  userId: string;
}
