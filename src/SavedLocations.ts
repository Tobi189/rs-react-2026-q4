type Units = 'metric' | 'imperial';
type Status = 'idle' | 'loading' | 'success' | 'error';

export type SavedLocation = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units; // per-location, chosen at search time
  weather?: {
    tempC: number;
    code: number;
    fetchedAt: number;
  }; // cached result
  status: Status; // per-item fetch lifecycle
  error?: string;
};

export type SavedAction = { type: 'add'; location: SavedLocation } | { type: 'remove'; id: string };

export function SavedReducer(state: SavedLocation[], action: SavedAction): SavedLocation[] {
  switch (action.type) {
    case 'add':
      return [...state, action.location];
    case 'remove':
      return state.filter((item) => item.id !== action.id);
  }
}
