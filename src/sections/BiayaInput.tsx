import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Receipt } from 'lucide-react';
import { CurrencyInput } from '@/components/CurrencyInput';
import type { CalculatorState } from '@/types';

interface BiayaInputProps {
  state: CalculatorState;
  onUpdate: <K extends keyof CalculatorState>(field: K, value: number) => void;
}

export function BiayaInput({ state, onUpdate }: BiayaInputProps) {
  return (
    <Card className="border-amber-100 shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2 text-amber-700">
          <Receipt className="w-5 h-5" />
          Biaya Operasional
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <CurrencyInput
          label="Biaya per Konversi"
          value={state.biayaKonversi}
          onChange={(v) => onUpdate('biayaKonversi', v)}
        />
        <CurrencyInput
          label="Biaya Lainnya"
          value={state.biayaLainnya}
          onChange={(v) => onUpdate('biayaLainnya', v)}
        />
        <CurrencyInput
          label="Iklan"
          value={state.iklan}
          onChange={(v) => onUpdate('iklan', v)}
        />
        <CurrencyInput
          label="Fee"
          value={state.fee}
          onChange={(v) => onUpdate('fee', v)}
        />
      </CardContent>
    </Card>
  );
}
