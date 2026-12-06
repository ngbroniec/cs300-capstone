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
  renderAt("/nope");
  expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Back to the book list" })).toHaveAttribute("href", "/books");
});

test("a book id in the URL is read by the detail page", () => {
  renderAt("/books/books-02");
  expect(screen.getByRole("heading", { name: "Book books-02" })).toBeInTheDocument();
});