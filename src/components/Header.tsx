import { NavLink } from 'react-router';

export default function Header() {
  return (
    <header>
      <nav>
        <NavLink to="/">Catalog</NavLink>
        {' | '}
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
}
