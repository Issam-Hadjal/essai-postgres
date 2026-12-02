import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

// The list reads the database and awaits connection(): Vitest cannot render that async
// Server Component. It is replaced here, and so is the form's Server Action.
vi.mock("./notes/notes-list", () => ({
  NotesList: () => <p>liste des notes</p>,
}));
vi.mock("./notes/actions", () => ({ addNoteAction: async () => {} }));

import Home from "./page";

describe("Home", () => {
  it("shows the project title as the page heading", () => {
    render(<Home />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.textContent).toBe("Essai Postgres");
  });

  it("shows the note form with a labelled field of 500 characters and the Ajouter button", () => {
    render(<Home />);
    const field = screen.getByLabelText("Note") as HTMLTextAreaElement;
    expect(field.required).toBe(true);
    expect(field.maxLength).toBe(500);
    expect(screen.getByRole("button", { name: "Ajouter" })).toBeTruthy();
  });
});
