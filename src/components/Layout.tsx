import { NavLink, Outlet } from 'react-router-dom';

export function Layout() {
  return (
    <>
      <nav>
        <NavLink to="/" end>
          Characters
        </NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
      <Outlet />
    </>
  );
}
