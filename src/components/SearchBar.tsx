import { useState } from 'react';

type SearchBarProps = {
  onSearch: (city: string, units: 'metric' | 'imperial') => void;
};

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [city, setCity] = useState('');
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();

        const trimmedCity = city.trim();
        if (!trimmedCity) return;

        onSearch(trimmedCity, unit);
      }}
    >
      <label htmlFor="city">City</label>
      <input
        id="city"
        value={city}
        onChange={(event) => setCity(event.target.value)}
        placeholder="Enter a City"
      />

      <label htmlFor="units">Units</label>
      <select
        id="units"
        value={unit}
        onChange={(event) => {
          setUnit(event.target.value === 'imperial' ? 'imperial' : 'metric');
        }}
      >
        <option value="metric">Metric (°C)</option>
        <option value="imperial">Imperial (°F)</option>
      </select>

      <button type="submit">Search</button>
    </form>
  );
}
