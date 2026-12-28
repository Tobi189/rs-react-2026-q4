import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <>
      <h1>404 - Page not found</h1>
      <Link to="/">Products page</Link>
    </>
  );
}
