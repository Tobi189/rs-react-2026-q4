import About from './pages/About';
import Catalog from './pages/Catalog';
import NotFound from './pages/NotFound';
import { Route, Routes } from 'react-router';
import Layout from './layouts/Layout';
import CharacterDetails from './pages/CharacterDetails';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="/" element={<Catalog />}>
          <Route path="character/:id" element={<CharacterDetails />} />
        </Route>
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
