import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface CurrencyInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  placeholder?: string;
  min?: number;
}

export function CurrencyInput({ 
  label, 
  value, 
  onChange, 
  placeholder = '0',
  min = 0 
}: CurrencyInputProps) {
  const formatRupiah = (num: number): string => {
    return num.toLocaleString('id-ID');
  };

  const parseRupiah = (str: string): number => {
    const cleaned = str.replace(/[^\d]/g, '');
    return cleaned ? parseInt(cleaned, 10) : 0;
  };

  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-slate-600">{label}</Label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">
          Rp
        </span>
        <Input
          type="text"
          inputMode="numeric"
          value={formatRupiah(value)}
          onChange={(e) => onChange(parseRupiah(e.target.value))}
          placeholder={placeholder}
          min={min}
          className="pl-10 text-right font-medium bg-white border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20"
        />
      </div>
    </div>
  );
}
