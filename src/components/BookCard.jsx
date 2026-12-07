import { Link } from "react-router";

export default function BookCard({ book }) {
  const creator = book.creator ?? "Unknown creator";
  const category = book.category ?? "Uncategorized";
  const length = book.minutes ? `${book.minutes} min` : "Time not listed";

  return (
    <li className="card">
      <h2>
        <Link to={`/books/${book.id}`}>{book.title}</Link>
      </h2>
      <p>by {creator}</p>
      <p>
        {category} · {length}
      </p>
    </li>
  );
}