import { db } from "./db";
import { sessions, type InsertSession } from "@shared/schema";

export interface IStorage {
  logSessionStart(session: InsertSession): Promise<void>;
  logSessionEnd(username: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async logSessionStart(session: InsertSession): Promise<void> {
    // In a real app, you might want to create a new row
    await db.insert(sessions).values(session);
  }

  async logSessionEnd(username: string): Promise<void> {
    // This is a simplified logging, in a real app we'd update the specific session ID
    // For now, we just track starts in the DB for history
  }
}

export const storage = new DatabaseStorage();
