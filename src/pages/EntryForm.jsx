import { useEffect } from "react";

export default function EntryForm() {
  useEffect(() => {
    document.title = "Entry Form | Reading Planner";
  }, []);

  return <h1>Add to your plan</h1>;
}