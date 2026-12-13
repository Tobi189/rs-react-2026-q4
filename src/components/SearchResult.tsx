type SearchResultProps = {
  city: string;
  temperature: number;
  units: 'metric' | 'imperial';
  weatherCode: number;
  fetchedAt: number;
};

export default function SearchResult({
  city,
  temperature,
  units,
  weatherCode,
  fetchedAt,
}: SearchResultProps) {
  const formattedFetchedAt = new Date(fetchedAt).toLocaleString();

  return (
    <section>
      <h2>{city}</h2>
      <p>
        Current temperature: {temperature}°{units === 'metric' ? 'C' : 'F'}
      </p>
      <p>Weather code: {weatherCode}</p>
      <p>Fetched at: {formattedFetchedAt}</p>
    </section>
  );
}
