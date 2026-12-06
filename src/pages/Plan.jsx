import { useEffect } from "react";
import { Link } from "react-router";
import StatusMessage from "../components/StatusMessages.jsx";

export default function PlanPage({ entries, books }) {
  useEffect(() => {
    document.title = "My Reading Plan | Reading Planner";
  }, []);

  const totalMinutes = entries.reduce((sum, entry) => sum + entry.minutes, 0);

  return (
    <>
      <h1>My Plan</h1>
      {entries.length === 0 ? (
        <>
          <StatusMessage kind="empty" message="Your plan is empty." />
          <p>
            <Link to="/books">Browse All Books</Link>
          </p>
        </>
      ) : (
        <>
          <ul className="plan">
            {entries.map((entry) => {
              const book = books.find((b) => b.id === entry.bookId);
              return (
                <li key={entry.id}>
                  {book.title}: {entry.minutes} min
                </li>
              );
            })}
          </ul>
          <p>Total: {totalMinutes} min</p>
        </>
      )}
    </>
  );
}