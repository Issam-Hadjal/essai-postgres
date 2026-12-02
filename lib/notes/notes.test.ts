// @vitest-environment node
import { describe, expect, it } from "vitest";
import { testDb } from "@/lib/test-db";
import { addNote, MAX_NOTE_LENGTH } from "./add-note";
import { listNotes } from "./list-notes";

describe("addNote", () => {
  it("writes a note that listNotes reads back, trimmed", async () => {
    const base = await testDb();
    await addNote(base, "  Une note entourée d’espaces  ");

    const notes = await listNotes(base);

    expect(notes).toHaveLength(1);
    expect(notes[0].text).toBe("Une note entourée d’espaces");
    expect(typeof notes[0].id).toBe("number");
    expect(notes[0].createdAt).toBeInstanceOf(Date);
  });

  it("accepts a note of exactly 500 characters", async () => {
    const base = await testDb();
    await addNote(base, "a".repeat(MAX_NOTE_LENGTH));

    expect(await listNotes(base)).toHaveLength(1);
  });

  it("refuses an empty text without writing a row", async () => {
    const base = await testDb();

    await expect(addNote(base, "")).rejects.toThrow();

    expect(await listNotes(base)).toHaveLength(0);
  });

  it("refuses a text made only of spaces without writing a row", async () => {
    const base = await testDb();

    await expect(addNote(base, "   \n\t  ")).rejects.toThrow();

    expect(await listNotes(base)).toHaveLength(0);
  });

  it("refuses more than 500 characters without writing a row", async () => {
    const base = await testDb();

    await expect(addNote(base, "a".repeat(MAX_NOTE_LENGTH + 1))).rejects.toThrow();

    expect(await listNotes(base)).toHaveLength(0);
  });
});

describe("listNotes", () => {
  it("returns the most recent note first", async () => {
    const base = await testDb();
    await addNote(base, "la plus ancienne");
    await addNote(base, "la plus récente");

    const notes = await listNotes(base);

    expect(notes.map((note) => note.text)).toEqual(["la plus récente", "la plus ancienne"]);
  });

  it("returns an empty list on a new database", async () => {
    const base = await testDb();

    expect(await listNotes(base)).toEqual([]);
  });
});
