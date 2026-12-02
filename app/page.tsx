import { Suspense } from "react";
import { NoteForm } from "./notes/note-form";
import { NotesList } from "./notes/notes-list";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Essai Postgres</h1>
      <p className="mt-2 text-zinc-700 dark:text-zinc-300">
        Un carnet de notes gardées dans une base Postgres, pour essayer le pipeline sur une vraie base.
      </p>
      <NoteForm />
      <Suspense
        fallback={<p className="mt-8 text-zinc-700 dark:text-zinc-300">Chargement des notes…</p>}
      >
        <NotesList />
      </Suspense>
    </main>
  );
}
