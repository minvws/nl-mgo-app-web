import { ReactNode } from 'react';

export interface DebugInfoProps {
    readonly value: { id: string };
    readonly children: ReactNode;
}

export function DebugInfo({ value, children }: DebugInfoProps) {
    return (
        <div className="relative">
            <span className="absolute top-2 right-2 font-[monospace] text-[12px] text-gray-500">
                {value.id}
            </span>
            {children}
        </div>
    );
}
