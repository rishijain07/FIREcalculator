import React from 'react';
import { cn } from '../../utils/cn';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, prefix, suffix, type = "text", ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label className="text-sm font-medium text-zinc-400 ml-1">
            {label}
          </label>
        )}
        <div className="relative flex items-center w-full">
          {prefix && (
            <div className="absolute left-3 text-zinc-500 pointer-events-none">
              {prefix}
            </div>
          )}
          <input
            type={type}
            className={cn(
              "flex w-full rounded-xl bg-zinc-900/80 border border-zinc-800",
              "px-3 py-2.5 text-sm text-zinc-200 placeholder:text-zinc-600",
              "focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all",
              "disabled:cursor-not-allowed disabled:opacity-50",
              prefix && "pl-9",
              suffix && "pr-9",
              className
            )}
            ref={ref}
            {...props}
          />
          {suffix && (
            <div className="absolute right-3 text-zinc-500 pointer-events-none">
              {suffix}
            </div>
          )}
        </div>
      </div>
    );
  }
);
Input.displayName = "Input";
