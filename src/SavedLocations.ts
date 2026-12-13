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

export type SavedAction =
  | { type: 'add'; location: SavedLocation }
  | { type: 'remove'; id: string }
  | { type: 'refresh-start'; id: string }
  | { type: 'refresh-success'; id: string; weather: NonNullable<SavedLocation['weather']> }
  | { type: 'refresh-error'; id: string; error: string }
  | { type: 'reset-interrupted' };

export function SavedReducer(state: SavedLocation[], action: SavedAction): SavedLocation[] {
  switch (action.type) {
    case 'add':
      return [...state, action.location];
    case 'remove':
      return state.filter((item) => item.id !== action.id);
    case 'refresh-start':
      return state.map((item): SavedLocation =>
        item.id === action.id ? { ...item, status: 'loading', error: undefined } : item,
      );
    case 'refresh-success':
      return state.map((item): SavedLocation =>
        item.id === action.id
          ? { ...item, weather: action.weather, status: 'success', error: undefined }
          : item,
      );
    case 'refresh-error':
      return state.map((item): SavedLocation =>
        item.id === action.id ? { ...item, status: 'error', error: action.error } : item,
      );
    case 'reset-interrupted':
      return state.map((item): SavedLocation =>
        item.status === 'loading'
          ? { ...item, status: item.weather ? 'success' : 'idle', error: undefined }
          : item,
      );
  }
}
