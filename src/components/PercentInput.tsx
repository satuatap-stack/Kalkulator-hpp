import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface PercentInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  placeholder?: string;
  min?: number;
  max?: number;
}

export function PercentInput({ 
  label, 
  value, 
  onChange, 
  placeholder = '0',
  min = 0,
  max = 100
}: PercentInputProps) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-slate-600">{label}</Label>
      <div className="relative">
        <Input
          type="number"
          inputMode="decimal"
          value={value || ''}
          onChange={(e) => {
            const val = parseFloat(e.target.value) || 0;
            onChange(Math.min(Math.max(val, min), max));
          }}
          placeholder={placeholder}
          min={min}
          max={max}
          step="0.01"
          className="pr-8 text-right font-medium bg-white border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">
          %
        </span>
      </div>
    </div>
  );
}
