import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { useLocalStorage } from './useLocalStorage';

function counterReducer(count: number, action: 'increment' | 'decrement') {
  return action === 'increment' ? count + 1 : count - 1;
}

afterEach(() => localStorage.clear());

describe('useLocalStorage', () => {
  it('saves state and restores it on the next mount', () => {
    const first = renderHook(() => useLocalStorage('counter', counterReducer, 0));

    act(() => first.result.current[1]('increment'));
    expect(localStorage.getItem('counter')).toBe('1');

    first.unmount();

    const second = renderHook(() => useLocalStorage('counter', counterReducer, 0));
    expect(second.result.current[0]).toBe(1);
  });

  it('uses the fallback for invalid JSON', () => {
    localStorage.setItem('counter', '{');

    const { result } = renderHook(() => useLocalStorage('counter', counterReducer, 0));
    expect(result.current[0]).toBe(0);
  });
});
