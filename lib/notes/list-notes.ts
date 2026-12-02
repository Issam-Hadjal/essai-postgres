import { desc } from "drizzle-orm";
import type { Database } from "@/lib/db";
import { notes } from "@/lib/schema";

// The notes, the most recent first. The id breaks a tie between two notes written in
// the same instant, so the order is always the same.
export async function listNotes(base: Database) {
  return base.select().from(notes).orderBy(desc(notes.createdAt), desc(notes.id));
}
