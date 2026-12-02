"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { addNote, InvalidNoteError } from "@/lib/notes";

// The Server Action of the home page's form: it writes the note, then refreshes the
// page so that the list shows it. A note the notebook refuses leaves the page as it is;
// any other failure (the database) is thrown, so that it is not hidden.
export async function addNoteAction(formData: FormData): Promise<void> {
  const text = formData.get("text");
  try {
    await addNote(db(), typeof text === "string" ? text : "");
  } catch (error) {
    if (error instanceof InvalidNoteError) return;
    throw error;
  }
  revalidatePath("/");
}
