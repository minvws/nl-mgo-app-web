import { suppressConsoleError } from '$test/helpers';
import { renderHook } from '@testing-library/react';
import { type ReactNode } from 'react';
import { expect, test } from 'vitest';
import { DebugModeContext } from './DebugModeProvider';
import { useDebugMode } from './useDebugMode';

test('returns debug mode value from context', () => {
    const wrapper = ({ children }: { children: ReactNode }) => (
        <DebugModeContext.Provider value={{ isDebugEnabled: true }}>
            {children}
        </DebugModeContext.Provider>
    );

    const { result } = renderHook(() => useDebugMode(), { wrapper });

    expect(result.current).toBe(true);
});

test('throws when used outside DebugModeProvider', () => {
    suppressConsoleError(() => {
        expect(() => renderHook(() => useDebugMode())).toThrow(
            'useDebugMode must be used within DebugModeProvider.'
        );
    });
});
