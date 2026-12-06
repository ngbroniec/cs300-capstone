import { useEffect, useRef } from "react";
import { NavLink, Outlet, useLocation } from "react-router";

export default function Layout() {
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const isFirstLoad = useRef(true);

  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    mainRef.current.focus();
  }, [pathname]);

  return (
    <>
      <header>
        <strong>Reading Planner</strong>
        <nav aria-label="Main">
          <NavLink to="/books">Books</NavLink>
          <NavLink to="/plan" end>My Plan</NavLink>
          <NavLink to="/plan/new">Add to your plan</NavLink>
        </nav>
      </header>
      <main ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
    </>
  );
}