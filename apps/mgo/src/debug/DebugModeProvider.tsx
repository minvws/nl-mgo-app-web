import { appConfig } from '$/config';
import { createContext, type ReactNode, useEffect } from 'react';
import { resolveIsDebugEnabled } from './resolveIsDebugEnabled';

interface DebugModeContextValue {
    readonly isDebugEnabled: boolean;
}

const DebugModeContext = createContext<DebugModeContextValue | undefined>(undefined);
export { DebugModeContext };
export const DEBUG_MODE_LOCAL_STORAGE_KEY = 'debugModeEnabled';

interface DebugModeProviderProps {
    readonly children: ReactNode;
}

export const DebugModeProvider = ({ children }: DebugModeProviderProps) => {
    const isDebugEnabled = resolveIsDebugEnabled({
        enableDebugMode: appConfig.enable_debug_mode,
        search: window.location.search,
        storedDebugValue: localStorage.getItem(DEBUG_MODE_LOCAL_STORAGE_KEY),
    });

    useEffect(() => {
        if (!appConfig.enable_debug_mode) {
            return;
        }

        localStorage.setItem(DEBUG_MODE_LOCAL_STORAGE_KEY, String(isDebugEnabled));
    }, [isDebugEnabled]);

    return (
        <DebugModeContext.Provider value={{ isDebugEnabled }}>{children}</DebugModeContext.Provider>
    );
};
