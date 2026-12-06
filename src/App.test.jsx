import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import App from "./App.jsx";
import { beforeEach, expect, test, vi } from "vitest";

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

test("the home path redirects to the books page", () => {
  renderAt("/");
  expect(screen.getByRole("heading", { name: "Books" })).toBeInTheDocument();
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