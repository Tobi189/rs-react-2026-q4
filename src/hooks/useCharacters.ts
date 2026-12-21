import { useState, useEffect } from 'react';
import { getCharacters } from '../api/characters';
import type { Character, PaginationInfo } from '../types/character';

export function useCharacters(page: number, search: string) {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [paginationInfo, setPaginationInfo] = useState<PaginationInfo | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCharacters() {
      setLoading(true);
      setError(null);
      setCharacters([]);
      setPaginationInfo(null);

      try {
        const data = await getCharacters(page, search, controller.signal);

        if (!controller.signal.aborted) {
          setCharacters(data.results);
          setPaginationInfo(data.info);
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
  }, [page, search]);

  return { characters, loading, error, paginationInfo };
}
