import { useEffect } from "react";
import { useSearchParams } from "react-router";
import BookCard from "../components/BookCard.jsx";
import StatusMessage from "../components/StatusMessages.jsx";

export default function BooksPage({ books, status, onRetry }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";

  useEffect(() => {
    document.title = "Books | Reading Planner";
  }, []);

    const shownBooks = books.filter((book) =>
    `${book.title} ${book.creator ?? ""} ${book.category ?? ""}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  let content;
  if (status === "loading") {
    content = <StatusMessage kind="loading" message="Loading..." />;
  } else if (status === "error") {
    content = (
      <StatusMessage
        kind="error"
        message="We could not load the books."
        actionLabel="Retry"
        onAction={onRetry}
      />
    );
  } else if (status === "empty") {
    content = <StatusMessage kind="empty" message="No books available yet" />;
  } else if (shownBooks.length === 0) {
    content = <StatusMessage kind="empty" message="No books match up with your search" />;
  } else {
    content = (
      <ul className="cards">
        {shownBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </ul>
    );
  }

  return (
    <>
      <h1>Books</h1>
      <div className="search">
      <label htmlFor="search">Search by title, author, or genre</label>
      <input
        id="search"
        type="search"
        value={query}
        onChange={(e) =>
          setSearchParams(e.target.value ? { q: e.target.value } : {}, { replace: true })
        }
      />
      </div>
      {content}
    </>
  );
}