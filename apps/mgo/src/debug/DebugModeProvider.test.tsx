import { render, screen } from '@testing-library/react';
import { beforeEach, expect, test, vi } from 'vitest';
import { DEBUG_MODE_LOCAL_STORAGE_KEY, DebugModeProvider } from './DebugModeProvider';
import { useDebugMode } from './useDebugMode';

const hoisted = vi.hoisted(() => ({
    appConfig: {
        enable_debug_mode: true,
    },
}));

vi.mock('$/config', async (importOriginal) => {
    const actual = await importOriginal<typeof import('$/config')>();

    return {
        ...actual,
        appConfig: hoisted.appConfig,
    };
});

const DebugModeValue = () => {
    const isDebugEnabled = useDebugMode();

    return <span>{String(isDebugEnabled)}</span>;
};

beforeEach(() => {
    hoisted.appConfig.enable_debug_mode = true;
    localStorage.clear();
    window.history.replaceState({}, '', '/');
});

const setup = () => {
    render(
        <DebugModeProvider>
            <DebugModeValue />
        </DebugModeProvider>
    );
};

test('uses ?debug=true when enabled in config', () => {
    window.history.replaceState({}, '', '/?debug=true');
    setup();
    expect(screen.getByText('true')).toBeVisible();
    expect(localStorage.getItem(DEBUG_MODE_LOCAL_STORAGE_KEY)).toBe('true');
});

test('uses ?debug=false when enabled in config', () => {
    window.history.replaceState({}, '', '/?debug=false');
    setup();
    expect(screen.getByText('false')).toBeVisible();
    expect(localStorage.getItem(DEBUG_MODE_LOCAL_STORAGE_KEY)).toBe('false');
});

test('uses local storage value when query param is missing', () => {
    localStorage.setItem(DEBUG_MODE_LOCAL_STORAGE_KEY, 'true');
    setup();
    expect(screen.getByText('true')).toBeVisible();
});

test('ignores URL debug query when disabled in config', () => {
    hoisted.appConfig.enable_debug_mode = false;
    localStorage.setItem(DEBUG_MODE_LOCAL_STORAGE_KEY, 'true');
    window.history.replaceState({}, '', '/?debug=true');
    setup();
    expect(screen.getByText('false')).toBeVisible();
    expect(localStorage.getItem(DEBUG_MODE_LOCAL_STORAGE_KEY)).toBe('true');
});

test('does not persist debug mode when disabled in config', () => {
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');

    hoisted.appConfig.enable_debug_mode = false;
    window.history.replaceState({}, '', '/?debug=false');
    setup();

    expect(setItemSpy).not.toHaveBeenCalledWith(DEBUG_MODE_LOCAL_STORAGE_KEY, 'false');
    expect(setItemSpy).not.toHaveBeenCalledWith(DEBUG_MODE_LOCAL_STORAGE_KEY, 'true');
    setItemSpy.mockRestore();
});
