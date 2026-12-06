// src/pages/NotFoundPage.jsx
import { useEffect } from "react";
import { Link } from "react-router";

export default function NotFoundPage() {
  useEffect(() => {
    document.title = "Page Not Found | Reading Planner";
  }, []);

  return (
    <>
      <h1>Page not found</h1>
      <p>We couldn't find that page, sorry!</p>
      <p>
        <Link to="/books">Back to the book list</Link>
      </p>
    </>
  );
}