import { useEffect, useReducer, type Reducer } from 'react';

export function useLocalStorage<State, Action>(
  key: string,
  reducer: Reducer<State, Action>,
  fallback: State,
) {
  const [state, dispatch] = useReducer(reducer, fallback, (initial) => {
    try {
      const stored = localStorage.getItem(key);
      return stored === null ? initial : (JSON.parse(stored) as State);
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // Storage might be unavailable. Keep the in-memory state usable.
    }
  }, [key, state]);

  return [state, dispatch] as const;
}
