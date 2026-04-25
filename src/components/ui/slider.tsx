import * as React from "react"
import { cn } from '@/lib/utils'

interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  onValueChange?: (value: number[]) => void;
  value?: number[];
  min?: number;
  max?: number;
  step?: number;
}

const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  ({ className, value, onValueChange, min = 0, max = 100, step = 1, ...props }, ref) => (
    <input
      type="range"
      className={cn(
        "w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary",
        className
      )}
      ref={ref}
      value={value ? value[0] : min}
      min={min}
      max={max}
      step={step}
      onChange={(e) => onValueChange?.([parseFloat(e.target.value)])}
      {...props}
    />
  )
)
Slider.displayName = "Slider"

export { Slider }