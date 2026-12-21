import { Link } from 'react-router';

export default function NotFound() {
  return (
    <div>
      <h1>404 page</h1>
      <p>Page not found</p>
      <Link to="/">Back to catalog</Link>
    </div>
  );
}
