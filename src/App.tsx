import About from './pages/About';
import Catalog from './pages/Catalog';
import NotFound from './pages/NotFound';
import { Route, Routes } from 'react-router';
import Layout from './layouts/Layout';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Catalog />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
