import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package } from 'lucide-react';
import { CurrencyInput } from '@/components/CurrencyInput';
import type { CalculatorState } from '@/types';

interface ProductInputProps {
  state: CalculatorState;
  onUpdate: <K extends keyof CalculatorState>(field: K, value: number) => void;
}

export function ProductInput({ state, onUpdate }: ProductInputProps) {
  return (
    <Card className="border-emerald-100 shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2 text-emerald-700">
          <Package className="w-5 h-5" />
          Data Produk
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <CurrencyInput
          label="HPP (Harga Pokok Produksi)"
          value={state.hpp}
          onChange={(v) => onUpdate('hpp', v)}
        />
        <CurrencyInput
          label="Harga Jual"
          value={state.hargaJual}
          onChange={(v) => onUpdate('hargaJual', v)}
        />
      </CardContent>
    </Card>
  );
}
