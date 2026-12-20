import { NavLink, Outlet } from 'react-router-dom';

const NAV_LINKS = [
  { to: '/', label: 'Characters', end: true },
  { to: '/about', label: 'About', end: false },
];

export function Layout() {
  const links = NAV_LINKS.map((link) => (
    <NavLink key={link.to} to={link.to} end={link.end}>
      {link.label}
    </NavLink>
  ));

  return (
    <>
      <nav>{links}</nav>
      <Outlet />
    </>
  );
}
