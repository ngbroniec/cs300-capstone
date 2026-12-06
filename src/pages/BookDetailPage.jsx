import { useEffect } from "react";
import { useParams } from "react-router";

export default function BookDetailPage() {
  const { id } = useParams();

  useEffect(() => {
    document.title = "Book Details | Reading Planner";
  }, []);

  return <h1>Book {id}</h1>;
}