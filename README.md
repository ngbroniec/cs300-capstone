# CS300 React Capstone Project

Name: Nicholas Broniec

Live URL: https://ngbroniec.github.io/cs300-capstone

How to run and test: Use 'npm ci', 'npm run dev', 'npm test', and 'npm run build'

Description: The Reading Planner helps a Alex browse and search a catalog of fictional books and open one book's details.
Alex can add a planned reading entry through a validated form.
The plan page lists every entry with the total planned minutes, and the app shows clear loading, empty and error states with a Retry button.

## Reading Explorer and Planner (Recommended)

- Who uses it: Alex, a reader choosing fictional books and planning a short reading session.
- Goal: Browse and search books, open one book's details, add a planned reading entry, and review the plan.
- Supplied data: [Fictional books](public/data/books.json), in `public/data/books.json`.
- Suggested routes: /books; /books/:id; /plan; /plan/new; a separate not-found route.
- Form fields: book selection and planned minutes; reject a missing book and an invalid duration.
- Four display fields: title, creator, category, and estimated minutes.
- Out of scope: real accounts, purchases, and private reading records.