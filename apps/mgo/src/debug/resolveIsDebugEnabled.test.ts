import { expect, test } from 'vitest';
import { resolveIsDebugEnabled } from './resolveIsDebugEnabled';

test('returns false when debug mode is disabled in config', () => {
    expect(
        resolveIsDebugEnabled({
            enableDebugMode: false,
            search: '?debug=true',
            storedDebugValue: 'true',
        })
    ).toBe(false);
});

test('returns true when debug mode is enabled and query is true', () => {
    expect(
        resolveIsDebugEnabled({
            enableDebugMode: true,
            search: '?debug=true',
            storedDebugValue: null,
        })
    ).toBe(true);
});

test('returns false when debug mode is enabled and query is false', () => {
    expect(
        resolveIsDebugEnabled({
            enableDebugMode: true,
            search: '?debug=false',
            storedDebugValue: 'true',
        })
    ).toBe(false);
});

test('returns storage value when query is missing or invalid', () => {
    expect(
        resolveIsDebugEnabled({
            enableDebugMode: true,
            search: '',
            storedDebugValue: 'true',
        })
    ).toBe(true);
    expect(
        resolveIsDebugEnabled({
            enableDebugMode: true,
            search: '?debug=1',
            storedDebugValue: 'false',
        })
    ).toBe(false);
});

test('returns false when no valid query or local storage value is provided', () => {
    expect(
        resolveIsDebugEnabled({
            enableDebugMode: true,
            search: '',
            storedDebugValue: null,
        })
    ).toBe(false);
    expect(
        resolveIsDebugEnabled({
            enableDebugMode: true,
            search: '?debug=1',
            storedDebugValue: 'invalid',
        })
    ).toBe(false);
});
