import type { Database } from "@/lib/db";
import { notes } from "@/lib/schema";

// The longest note accepted: the same limit as the maxLength of the form field.
export const MAX_NOTE_LENGTH = 500;

// A text the notebook refuses: empty once trimmed, or longer than the limit. It is a
// class of its own so that the caller tells a refused note from a database failure.
export class InvalidNoteError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidNoteError";
  }
}

// A note is the text without its surrounding spaces, and it must be neither empty
// nor longer than 500 characters. A refused text writes no row: the check happens
// before the insert.
export async function addNote(base: Database, text: string): Promise<void> {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new InvalidNoteError("Une note ne peut pas être vide.");
  }
  if (trimmed.length > MAX_NOTE_LENGTH) {
    throw new InvalidNoteError(`Une note fait ${MAX_NOTE_LENGTH} caractères au plus.`);
  }
  await base.insert(notes).values({ text: trimmed });
}
