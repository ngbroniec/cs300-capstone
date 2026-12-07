import { useEffect } from "react";
import { Link, useParams } from "react-router";
import StatusMessage from "../components/StatusMessages.jsx";

export default function BookDetailPage({ books, status, onRetry }) {
  const { id } = useParams();
  const book = books.find((b) => b.id === id);
  const loaded = status === "success" || status === "empty";

  let title = "Book Details";
  if (loaded) {
    title = book ? book.title : "Book Not Found";
  }

  useEffect(() => {
    document.title = `${title} | Reading Planner`;
  }, [title]);

  let content;
  if (status === "loading") {
    content = <StatusMessage kind="loading" message="Loading book..." />;
  } else if (status === "error") {
    content = (
      <StatusMessage
        kind="error"
        message="We could not load the book."
        actionLabel="Retry"
        onAction={onRetry}
      />
    );
  } else if (!book) {
    content = <p>Sorry, we couldn't find a book with the ID "{id}".</p>;
  } else {
    content = (
      <>
        <p>by {book.creator ?? "Unknown creator"}</p>
        <p>
          {book.category ?? "Uncategorized"} ·{" "}
          {book.minutes ? `${book.minutes} min` : "Time not listed"}
        </p>
        <p>{book.description ?? "No description is currently available"}</p>
        <p>
          <Link to={`/plan/new?book=${book.id}`}>Add to Plan</Link>
        </p>
      </>
    );
  }

  return (
    <>
      <h1>{title}</h1>
      {content}
      <p>
        <Link to="/books">Back to Book List</Link>
      </p>
    </>
  );
}