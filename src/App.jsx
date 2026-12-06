import "./styles.css";
import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router";
import Layout from "./components/Layout.jsx";
import BooksPage from "./pages/BooksPage.jsx";
import BookDetailPage from "./pages/BookDetailPage.jsx";
import Plan from "./pages/Plan.jsx";
import EntryForm from "./pages/EntryForm.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  const [books, setBooks] = useState([]);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);
  const [entries, setEntries] = useState([]); // reading plan

  useEffect(() => {
    let ignore = false;

    async function loadBooks() {
      setStatus("loading");
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}data/books.json`);
        if (!response.ok) {
          throw new Error("Bad response");
        }
        const data = await response.json();
        if (ignore) return;
        setBooks(data);
        setStatus(data.length === 0 ? "empty" : "success");
      } catch {
        if (!ignore) setStatus("error");
      }
    }

    loadBooks();
    return () => {
      ignore = true;
    };
  }, [attempt]);

    function addEntry(bookId, minutes) {
    setEntries([...entries, { id: crypto.randomUUID(), bookId, minutes }]);
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/books" replace />} />
        <Route
          path="books"
          element={
            <BooksPage
              books={books}
              status={status}
              onRetry={() => setAttempt(attempt + 1)}
            />
          }
        />
        <Route
          path="books/:id"
          element={
            <BookDetailPage
              books={books}
              status={status}
              onRetry={() => setAttempt(attempt + 1)}
            />
          }
        />
                <Route path="plan" element={<Plan entries={entries} books={books} />} />
        <Route
          path="plan/new"
          element={
            <EntryForm
              books={books}
              status={status}
              onRetry={() => setAttempt(attempt + 1)}
              onAddEntry={addEntry}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}