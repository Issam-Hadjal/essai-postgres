import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

// The notes of the home page: the text as typed, without its surrounding spaces
// (lib/notes/ trims it before writing), and the instant it was written.
export const notes = pgTable("notes", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  text: text().notNull(),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});
