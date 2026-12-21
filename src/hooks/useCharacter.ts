import { useState, useEffect } from 'react';
import { getCharacter } from '../api/characters';
import type { Character } from '../types/character';

export function useCharacter(id: string) {
  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCharacter() {
      setLoading(true);
      setError(null);
      setCharacter(null);

      try {
        const data = await getCharacter(id, controller.signal);

        if (!controller.signal.aborted) {
          setCharacter(data);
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

    loadCharacter();

    return () => controller.abort();
  }, [id]);

  return { character, loading, error };
}
