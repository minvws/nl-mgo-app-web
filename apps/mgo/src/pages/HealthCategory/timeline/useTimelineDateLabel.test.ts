import { TestAppProviders } from '$test/helpers';
import { appMessage } from '@minvws/mgo-intl/test/shared';
import { renderHook } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { useTimelineDateLabel } from './useTimelineDateLabel';

beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-04-30T12:00:00.000Z'));
});

afterEach(() => {
    vi.useRealTimers();
});

test('returns "Vandaag" for todays date', () => {
    const { result } = renderHook(() => useTimelineDateLabel(), {
        wrapper: TestAppProviders,
    });
    const timelineLabel = result.current(new Date('2026-04-30T09:00:00.000Z'));
    expect(timelineLabel).toBe(appMessage('common.today'));
});

test('returns "Gisteren" for yesterdays date', () => {
    const { result } = renderHook(() => useTimelineDateLabel(), {
        wrapper: TestAppProviders,
    });

    const timelineLabel = result.current(new Date('2026-04-29T09:00:00.000Z'));
    expect(timelineLabel).toBe(appMessage('common.yesterday'));
});

test('falls back to formatted date for older dates', () => {
    const { result } = renderHook(() => useTimelineDateLabel(), {
        wrapper: TestAppProviders,
    });

    const timelineLabel = result.current(new Date('2026-04-28T09:00:00.000Z'));
    expect(timelineLabel).toBe('28 april 2026');
});
