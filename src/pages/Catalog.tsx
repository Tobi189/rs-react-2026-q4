import { useState, useEffect } from 'react';
import { getCharacters } from '../api/characters';
import type { Character } from '../types/character';
import CharacterCard from '../components/CharacterCard';

export default function Catalog() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCharacters() {
      try {
        const data = await getCharacters(controller.signal);
        if (!controller.signal.aborted) {
          setCharacters(data.results);
        }
      } catch (e) {
        if (controller.signal.aborted) return;
        setError(e instanceof Error ? e.message : String(e));
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadCharacters();
    return () => controller.abort();
  }, []);

  return (
    <div>
      <h1>Character Catalog</h1>
      <ul>
        {characters.map((character) => (
          <li key={character.id}>
            <CharacterCard character={character} />
          </li>
        ))}
      </ul>
      {loading && <p>Loading...</p>}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
