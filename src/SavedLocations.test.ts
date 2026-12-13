import { describe, expect, it } from 'vitest';

import { SavedReducer, type SavedLocation } from './SavedLocations';

describe('SavedReducer', () => {
  it('adds a location and removes only the matching id', () => {
    const tbilisi: SavedLocation = {
      id: 'tbilisi',
      name: 'Tbilisi',
      latitude: 41.72,
      longitude: 44.79,
      units: 'metric',
      status: 'success',
      weather: { tempC: 14.5, code: 0, fetchedAt: 123 },
    };
    const london: SavedLocation = {
      ...tbilisi,
      id: 'london',
      name: 'London',
    };

    const withTbilisi = SavedReducer([], { type: 'add', location: tbilisi });
    const withBoth = SavedReducer(withTbilisi, { type: 'add', location: london });
    const remaining = SavedReducer(withBoth, { type: 'remove', id: 'tbilisi' });

    expect(withTbilisi).toEqual([tbilisi]);
    expect(withBoth).toEqual([tbilisi, london]);
    expect(remaining).toEqual([london]);
    expect(withBoth).toEqual([tbilisi, london]);
  });
});
