import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import StatusMessage from "../components/StatusMessages.jsx";

export default function EntryForm({ books, status, onRetry, onAddEntry }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [bookId, setBookId] = useState(searchParams.get("book") ?? "");
  const [minutes, setMinutes] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    document.title = "Add to plan | Reading Planner";
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = {};
    if (!books.some((book) => book.id === bookId)) {
      newErrors.book = "Choose a book";
    }
    const number = Number(minutes);
    if (!(number > 0)) {
      newErrors.minutes = "Enter a number of minutes greater than 0";
    }
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onAddEntry(bookId, number);
      navigate("/plan");
    }
  }

  let content;
  if (status === "loading") {
    content = <StatusMessage kind="loading" message="Loading books..." />;
  } else if (status === "error") {
    content = (
      <StatusMessage
        kind="error"
        message="We could not load the books."
        actionLabel="Retry"
        onAction={onRetry}
      />
    );
  } else {
    content = (
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="book">Book</label>
          <select
            id="book"
            value={bookId}
            onChange={(e) => setBookId(e.target.value)}
            aria-invalid={errors.book ? "true" : undefined}
            aria-describedby={errors.book ? "book-error" : undefined}
          >
            <option value="">Select a Book</option>
            {books.map((book) => (
              <option key={book.id} value={book.id}>
                {book.title}
              </option>
            ))}
          </select>
          {errors.book && (
            <p id="book-error" className="error" role="alert">
              {errors.book}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="minutes">Planned Minutes</label>
          <input
            id="minutes"
            type="number"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            aria-invalid={errors.minutes ? "true" : undefined}
            aria-describedby={errors.minutes ? "minutes-error" : undefined}
          />
          {errors.minutes && (
            <p id="minutes-error" className="error" role="alert">
              {errors.minutes}
            </p>
          )}
        </div>

        <button type="submit">Save an Entry</button>
      </form>
    );
  }

  return (
    <>
      <h1>Add to Plan</h1>
      {content}
    </>
  );
}