"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SwitchProps {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    label?: string;
    description?: string;
    disabled?: boolean;
    className?: string;
}

export function Switch({
    checked,
    onCheckedChange,
    label,
    description,
    disabled = false,
    className,
}: SwitchProps) {
    return (
        <label
            className={cn(
                "flex items-center justify-between p-4 rounded-lg border transition-all cursor-pointer hover:shadow-md",
                checked
                    ? "bg-blue-50 border-blue-300 shadow-sm"
                    : "bg-white border-slate-200 hover:border-slate-300",
                disabled && "opacity-50 cursor-not-allowed",
                className
            )}
        >
            <div className="flex-1 pr-4">
                <div className="flex items-center gap-2">
                    <span className={cn("font-medium text-sm", checked ? "text-blue-900" : "text-slate-700")}>
                        {label}
                    </span>
                </div>
                {description && (
                    <p className="text-xs text-slate-500 mt-1">{description}</p>
                )}
            </div>
            <button
                type="button"
                role="switch"
                aria-checked={checked}
                disabled={disabled}
                onClick={() => !disabled && onCheckedChange(!checked)}
                className={cn(
                    "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",
                    checked ? "bg-blue-600" : "bg-slate-300"
                )}
            >
                <span
                    className={cn(
                        "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                        checked ? "translate-x-6" : "translate-x-1"
                    )}
                />
            </button>
        </label>
    );
}
