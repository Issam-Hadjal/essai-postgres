import { connection } from "next/server";
import { db } from "@/lib/db";
import { listNotes } from "@/lib/notes";

// The list of the home page, the most recent first. It reads the database, so it runs
// on request: await connection() first, and the page places it under <Suspense>.
export async function NotesList() {
  await connection();
  const notes = await listNotes(db());

  if (notes.length === 0) {
    return <p className="mt-8 text-zinc-700 dark:text-zinc-300">Aucune note pour l’instant.</p>;
  }

  return (
    <ul className="mt-8 flex flex-col gap-3">
      {notes.map((note) => (
        <li key={note.id} className="rounded border border-zinc-200 px-4 py-3 dark:border-zinc-800">
          <p className="whitespace-pre-wrap">{note.text}</p>
        </li>
      ))}
    </ul>
  );
}
