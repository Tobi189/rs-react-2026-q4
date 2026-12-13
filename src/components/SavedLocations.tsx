import type { SavedLocation } from '../SavedLocations';
import SearchResult from './SearchResult';

type Props = {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
};

export default function SavedLocationsComponent({ locations, onRemove }: Props) {
  return (
    <ul>
      {locations.map((location) => (
        <li key={location.id}>
          {location.weather ? (
            <SearchResult
              city={location.name}
              temperature={
                location.units === 'metric'
                  ? location.weather.tempC
                  : (location.weather.tempC * 9) / 5 + 32
              }
              weatherCode={location.weather.code}
              units={location.units}
              fetchedAt={location.weather.fetchedAt}
            />
          ) : (
            <p>Weather not available yet for {location.name}.</p>
          )}
          <button
            onClick={() => {
              onRemove(location.id);
            }}
          >
            Remove
          </button>
        </li>
      ))}
    </ul>
  );
}
