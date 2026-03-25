import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Scissors } from 'lucide-react';
import { PercentInput } from '@/components/PercentInput';
import type { CalculatorState } from '@/types';

interface PotonganInputProps {
  state: CalculatorState;
  onUpdate: <K extends keyof CalculatorState>(field: K, value: number) => void;
}

export function PotonganInput({ state, onUpdate }: PotonganInputProps) {
  return (
    <Card className="border-rose-100 shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2 text-rose-700">
          <Scissors className="w-5 h-5" />
          Potongan Marketplace
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          <PercentInput
            label="Admin"
            value={state.admin}
            onChange={(v) => onUpdate('admin', v)}
          />
          <PercentInput
            label="Gratis Ongkir Xtra"
            value={state.gratisOngkirXtra}
            onChange={(v) => onUpdate('gratisOngkirXtra', v)}
          />
          <PercentInput
            label="Affiliate"
            value={state.affiliate}
            onChange={(v) => onUpdate('affiliate', v)}
          />
          <PercentInput
            label="Live Xtra"
            value={state.liveXtra}
            onChange={(v) => onUpdate('liveXtra', v)}
          />
          <PercentInput
            label="CashBack"
            value={state.cashback}
            onChange={(v) => onUpdate('cashback', v)}
          />
          <PercentInput
            label="Coin"
            value={state.coin}
            onChange={(v) => onUpdate('coin', v)}
          />
          <PercentInput
            label="Voucher"
            value={state.voucher}
            onChange={(v) => onUpdate('voucher', v)}
          />
          <PercentInput
            label="Potongan Lain 1"
            value={state.potonganLain1}
            onChange={(v) => onUpdate('potonganLain1', v)}
          />
          <PercentInput
            label="Potongan Lain 2"
            value={state.potonganLain2}
            onChange={(v) => onUpdate('potonganLain2', v)}
          />
          <PercentInput
            label="Potongan Lain 3"
            value={state.potonganLain3}
            onChange={(v) => onUpdate('potonganLain3', v)}
          />
        </div>
      </CardContent>
    </Card>
  );
}
