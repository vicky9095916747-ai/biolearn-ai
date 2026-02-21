import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const Card = ({ className, children, ...props }) => {
    return (
        <div className={cn("glass-panel p-6", className)} {...props}>
            {children}
        </div>
    );
};

export const Button = ({ className, variant = 'primary', size = 'md', ...props }) => {
    const variants = {
        primary: "bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/20",
        secondary: "bg-slate-700 hover:bg-slate-600 text-slate-100",
        ghost: "hover:bg-slate-800/50 text-slate-300 hover:text-white"
    };

    const sizes = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-4 py-2",
        lg: "px-6 py-3 text-lg"
    };

    return (
        <button
            className={cn("rounded-lg font-medium transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none", variants[variant], sizes[size], className)}
            {...props}
        />
    );
};

export const ProgressBar = ({ value, max = 100, className }) => {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));
    return (
        <div className={cn("h-2 bg-slate-800 rounded-full overflow-hidden", className)}>
            <div
                className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-500 ease-out"
                style={{ width: `${percentage}%` }}
            />
        </div>
    );
};
