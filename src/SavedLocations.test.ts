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

  it('updates only the selected location through refresh states', () => {
    const oldWeather = { tempC: 12, code: 3, fetchedAt: 100 };
    const tbilisi: SavedLocation = {
      id: 'tbilisi',
      name: 'Tbilisi',
      latitude: 41.72,
      longitude: 44.79,
      units: 'metric',
      status: 'error',
      error: 'Previous failure',
      weather: oldWeather,
    };
    const london: SavedLocation = { ...tbilisi, id: 'london', status: 'success' };

    const loading = SavedReducer([tbilisi, london], { type: 'refresh-start', id: 'tbilisi' });
    expect(loading[0]).toMatchObject({ status: 'loading', weather: oldWeather });
    expect(loading[0]?.error).toBeUndefined();
    expect(loading[1]).toBe(london);
    expect(tbilisi.status).toBe('error');

    const failed = SavedReducer(loading, {
      type: 'refresh-error',
      id: 'tbilisi',
      error: 'Could not refresh weather',
    });
    expect(failed[0]).toMatchObject({ status: 'error', error: 'Could not refresh weather' });
    expect(failed[0]?.weather).toBe(oldWeather);

    const nextWeather = { tempC: 20, code: 1, fetchedAt: 200 };
    const succeeded = SavedReducer(failed, {
      type: 'refresh-success',
      id: 'tbilisi',
      weather: nextWeather,
    });
    expect(succeeded[0]).toMatchObject({ status: 'success', weather: nextWeather });
    expect(succeeded[0]?.error).toBeUndefined();
    expect(succeeded[1]).toBe(london);
  });

  it('restores an interrupted loading item to its cached status', () => {
    const cached: SavedLocation = {
      id: 'tbilisi',
      name: 'Tbilisi',
      latitude: 41.72,
      longitude: 44.79,
      units: 'metric',
      weather: { tempC: 12, code: 3, fetchedAt: 100 },
      status: 'loading',
    };
    const restored = SavedReducer([cached], { type: 'reset-interrupted' });
    expect(restored[0]?.status).toBe('success');
    expect(restored[0]?.weather).toBe(cached.weather);
  });
});
