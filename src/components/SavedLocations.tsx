import type { Dispatch } from 'react';

import type { SavedAction, SavedLocation } from '../SavedLocations';
import SavedLocationItem from './SavedLocationItem';

type Props = {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
  dispatch: Dispatch<SavedAction>;
};

export default function SavedLocationsComponent({ locations, onRemove, dispatch }: Props) {
  return (
    <ul>
      {locations.map((location) => (
        <SavedLocationItem
          key={location.id}
          location={location}
          onRemove={onRemove}
          dispatch={dispatch}
        />
      ))}
    </ul>
  );
}
