import "./styles.css";
import { Navigate, Route, Routes } from "react-router";
import Layout from "./components/Layout.jsx";
import BooksPage from "./pages/BooksPage.jsx";
import BookDetailPage from "./pages/BookDetailPage.jsx";
import Plan from "./pages/Plan.jsx";
import EntryForm from "./pages/EntryForm.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/books" replace />} />
        <Route path="books" element={<BooksPage />} />
        <Route path="books/:id" element={<BookDetailPage />} />
        <Route path="plan" element={<Plan />} />
        <Route path="plan/new" element={<EntryForm />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}