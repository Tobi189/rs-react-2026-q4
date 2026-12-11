import { useState } from 'react';

import SearchBar from './components/SearchBar';
/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  const [submittedSearch, setSubmittedSearch] = useState<{
    city: string;
    units: 'metric' | 'imperial';
  } | null>(null);

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar
        onSearch={(city, units) => {
          setSubmittedSearch({ city, units });
        }}
      />

      {submittedSearch && (
        <p>
          You searched for {submittedSearch.city} ({submittedSearch.units})
        </p>
      )}
    </main>
  );
}
