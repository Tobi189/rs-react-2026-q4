import About from './pages/About';
import Catalog from './pages/Catalog';
import NotFound from './pages/NotFound';
import { Link, Route, Routes } from 'react-router';
export function App() {
  return (
    <main>
      <Link to="/about">About</Link>
      {' | '}
      <Link to="/">Catalog</Link>

      <Routes>
        <Route path="/" element={<Catalog />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  );
}
