import React from 'react';
import { cn } from '../../utils/cn';

interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  formatValue?: (val: number) => string | React.ReactNode;
}

export const Slider: React.FC<SliderProps> = ({
  className,
  label,
  value,
  min,
  max,
  step = 1,
  formatValue,
  ...props
}) => {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className={cn("flex flex-col gap-3 w-full", className)}>
      {(label || formatValue) && (
        <div className="flex justify-between items-center px-1">
          {label && <label className="text-sm font-medium text-zinc-400">{label}</label>}
          {formatValue && <span className="text-sm font-bold text-zinc-200">{formatValue(value)}</span>}
        </div>
      )}
      <div className="relative h-2 rounded-full bg-zinc-800">
        <div
          className="absolute h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 pointer-events-none"
          style={{ width: `${percentage}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          {...props}
        />
        <div
          className="absolute top-1/2 -mt-2.5 w-5 h-5 rounded-full bg-white shadow-md border-2 border-cyan-500 pointer-events-none"
          style={{ left: `calc(${percentage}% - 10px)` }}
        />
      </div>
    </div>
  );
};
