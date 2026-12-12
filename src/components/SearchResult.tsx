type SearchResultProps = {
  city: string;
  temperature: number;
  units: 'metric' | 'imperial';
};

export default function SearchResult({ city, temperature, units }: SearchResultProps) {
  return (
    <section>
      <h2>{city}</h2>
      <p>
        Current temperature: {temperature}°{units === 'metric' ? 'C' : 'F'}
      </p>
    </section>
  );
}
