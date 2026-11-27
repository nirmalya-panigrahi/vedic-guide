import { describe, it, expect, vi, afterEach } from 'vitest';
import { renderHook, waitFor, act } from '@testing-library/react';
import { useReducedMotion } from '../useReducedMotion';
import { computeScrollPercent } from '../useScrollProgress';
import { useAudioAvailability } from '../useAudioAvailability';

describe('useReducedMotion', () => {
  const originalMatchMedia = window.matchMedia;

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
  });

  it('Blue Pill: reads initial preference and reacts to media query change events', () => {
    let listener: ((e: MediaQueryListEvent) => void) | null = null;
    window.matchMedia = vi.fn().mockImplementation(() => ({
      matches: true,
      addEventListener: (_: string, cb: (e: MediaQueryListEvent) => void) => {
        listener = cb;
      },
      removeEventListener: vi.fn(),
    }));

    const { result } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(true);

    act(() => {
      listener?.({ matches: false } as MediaQueryListEvent);
    });
    expect(result.current).toBe(false);
  });

  it('Red Pill: safely defaults to false if window.matchMedia is unavailable', () => {
    // @ts-expect-error testing missing browser API
    window.matchMedia = undefined;
    const { result } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(false);
  });
});

describe('computeScrollPercent', () => {
  it('Blue Pill: computes percentage accurately across scroll depth', () => {
    expect(computeScrollPercent(0, 2000, 1000)).toBe(0);
    expect(computeScrollPercent(500, 2000, 1000)).toBe(50);
    expect(computeScrollPercent(1000, 2000, 1000)).toBe(100);
  });

  it('Red Pill: guards against zero/negative scroll range and out-of-bounds values', () => {
    expect(computeScrollPercent(100, 800, 1000)).toBe(0);
    expect(computeScrollPercent(50, 1000, 1000)).toBe(0);
    expect(computeScrollPercent(-25, 2000, 1000)).toBe(0);
    expect(computeScrollPercent(5000, 2000, 1000)).toBe(100);
    expect(computeScrollPercent(10, Number.NaN, 1000)).toBe(0);
  });
});

describe('useAudioAvailability', () => {
  const originalFetch = globalThis.fetch;

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('Blue Pill: enables audio when HEAD returns ok with audio content-type', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      headers: new Headers({ 'content-type': 'audio/mpeg' }),
    });

    const { result } = renderHook(() => useAudioAvailability('audio/rta.mp3'));
    await waitFor(() => {
      expect(result.current.audioAvailable).toBe(true);
    });
  });

  it('Red Pill: disables audio when server returns HTML fallback or network error', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      headers: new Headers({ 'content-type': 'text/html' }),
    });

    const { result } = renderHook(() => useAudioAvailability('audio/missing.mp3'));
    await waitFor(() => {
      expect(result.current.audioAvailable).toBe(false);
    });

    globalThis.fetch = vi.fn().mockRejectedValue(new Error('Network failure'));
    const { result: errResult } = renderHook(() => useAudioAvailability('audio/error.mp3'));
    await waitFor(() => {
      expect(errResult.current.audioAvailable).toBe(false);
    });
  });
});
