import { useContext } from 'react';
import { DebugModeContext } from './DebugModeProvider';

export const useDebugMode = (): boolean => {
    const context = useContext(DebugModeContext);

    if (!context) {
        throw new Error('useDebugMode must be used within DebugModeProvider.');
    }

    return context.isDebugEnabled;
};
