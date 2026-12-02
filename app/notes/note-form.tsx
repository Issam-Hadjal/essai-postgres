import { addNoteAction } from "./actions";

// The form of the home page: a labelled field of at most 500 characters and the
// « Ajouter » button. It is a Server Component: the form posts to the Server Action,
// which works without JavaScript too.
export function NoteForm() {
  return (
    <form action={addNoteAction} className="mt-8 flex flex-col gap-2">
      <label htmlFor="note" className="text-sm font-medium">
        Note
      </label>
      <textarea
        id="note"
        name="text"
        required
        maxLength={500}
        rows={3}
        className="w-full rounded border border-zinc-300 bg-white px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
      />
      <button
        type="submit"
        className="self-start rounded bg-zinc-900 px-4 py-2 font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
      >
        Ajouter
      </button>
    </form>
  );
}
