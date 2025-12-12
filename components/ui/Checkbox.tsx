"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    containerClassName?: string;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
    ({ className, label, containerClassName, checked, onChange, ...props }, ref) => {
        return (
            <label
                className={cn(
                    "flex items-center space-x-2 cursor-pointer select-none",
                    containerClassName
                )}
            >
                <div className="relative">
                    <input
                        type="checkbox"
                        className="peer sr-only"
                        ref={ref}
                        checked={checked}
                        onChange={onChange}
                        {...props}
                    />
                    <div
                        className={cn(
                            "h-5 w-5 rounded border border-slate-300 bg-white transition-all peer-focus:ring-2 peer-focus:ring-blue-500 peer-focus:ring-offset-1 peer-checked:bg-blue-600 peer-checked:border-blue-600 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
                            className
                        )}
                    />
                    <Check
                        className={cn(
                            "absolute top-0.5 left-0.5 h-4 w-4 text-white opacity-0 transition-opacity peer-checked:opacity-100 pointer-events-none"
                        )}
                    />
                </div>
                {label && <span className="text-sm font-medium text-slate-700">{label}</span>}
            </label>
        );
    }
);
Checkbox.displayName = "Checkbox";

export { Checkbox };
