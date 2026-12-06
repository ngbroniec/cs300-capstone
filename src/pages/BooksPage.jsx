import { useEffect } from "react";

export default function BooksPage() {
  useEffect(() => {
    document.title = "Books | Reading Planner";
  }, []);

  return <h1>Books</h1>;
}