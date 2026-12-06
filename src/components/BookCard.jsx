import { Link } from "react-router";

export default function BookCard({ book }) {
  return (
    <li className="card">
      <h2>
        <Link to={`/books/${book.id}`}>{book.title}</Link>
      </h2>
      <p>by {book.creator}</p>
      <p>
        {book.category} · {book.minutes} min
      </p>
    </li>
  );
}