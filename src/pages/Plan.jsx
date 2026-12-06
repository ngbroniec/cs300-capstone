import { useEffect } from "react";

export default function PlanPage() {
  useEffect(() => {
    document.title = "My Plan | Reading Planner";
  }, []);

  return (
    <>
      <h1>My Reading Plan</h1>
      <p>Any planned reading entries will show up here</p>
    </>
  );
}