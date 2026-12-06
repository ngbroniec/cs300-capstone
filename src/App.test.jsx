import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import App from "./App.jsx";
import { beforeEach, expect, test, vi } from "vitest";
import userEvent from "@testing-library/user-event";

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
});

test("an unknown path shows the not-found page with a link back", () => {
  renderAt("/notfound");
  expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Back to the book list" })).toHaveAttribute("href", "/books");
});

function stubBooks() {
  const books = [
    {
      id: "books-02",
      title: "River Sketches",
      creator: "Leo Park",
      category: "Art",
      minutes: 180,
      description: "Fictional practice book for the art collection.",
    },
  ];
  vi.stubGlobal(
    "fetch",
    vi.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve(books) }))
  );
}

test("opens the detail page for a valid book id", async () => {
  stubBooks();
  renderAt("/books/books-02");
  expect(await screen.findByRole("heading", { name: "River Sketches" })).toBeInTheDocument();
  expect(screen.getByText("by Leo Park")).toBeInTheDocument();
});

test("shows a link back to the list for an unknown book id", async () => {
  stubBooks();
  renderAt("/books/books-99");
  expect(await screen.findByRole("heading", { name: "Book Not Found" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Back to Book List" })).toHaveAttribute("href", "/books");
});

test("rejects a missing book and invalid minutes with clear messages", async () => {
  stubBooks();
  renderAt("/plan/new");
  await screen.findByRole("option", { name: "River Sketches" });
  await userEvent.click(screen.getByRole("button", { name: "Save an Entry" }));
  expect(screen.getByText("Choose a book")).toBeInTheDocument();
  expect(screen.getByText("Enter a number of minutes greater than 0")).toBeInTheDocument();
});

test("adds a valid entry and shows it on the plan page", async () => {
  stubBooks();
  renderAt("/plan/new");
  await screen.findByRole("option", { name: "River Sketches" });
  await userEvent.selectOptions(screen.getByLabelText("Book"), "books-02");
  await userEvent.type(screen.getByLabelText("Planned Minutes"), "45");
  await userEvent.click(screen.getByRole("button", { name: "Save an Entry" }));
  expect(screen.getByRole("heading", { name: "My Plan" })).toBeInTheDocument();
  expect(screen.getByText("River Sketches: 45 min")).toBeInTheDocument();
});

test("shows an error and recovers when Retry is pressed", async () => {
  stubBooks();
  const working = fetch;
  vi.stubGlobal("fetch", vi.fn().mockRejectedValueOnce(new Error("offline")).mockImplementation(working));
  renderAt("/books");
  expect(await screen.findByText("We could not load the books.")).toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: "Retry" }));
  expect(await screen.findByText("River Sketches")).toBeInTheDocument();
});

test("shows readable text for a book with missing fields", async () => {
  const incomplete = [{ id: "practice-incomplete", title: "Incomplete practice record" }];
  vi.stubGlobal(
    "fetch",
    vi.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve(incomplete) }))
  );
  renderAt("/books");
  expect(await screen.findByText("by Unknown creator")).toBeInTheDocument();
  expect(screen.getByText("Uncategorized · Length not listed")).toBeInTheDocument();
});