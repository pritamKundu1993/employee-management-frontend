import { type ReactNode } from 'react';

interface FieldProps {
    label: string;
    error?: string;
    children: ReactNode;
}

export default function Field({ label, error, children }: FieldProps) {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[3px] text-slate-500">{label}</label>
            {children}
            {error && (
                <span className="text-xs text-red-400 flex items-center gap-1">⚠ {error}</span>
            )}
        </div>
    );
}
