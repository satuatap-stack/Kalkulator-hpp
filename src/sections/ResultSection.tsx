import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calculator, TrendingDown, TrendingUp, Wallet, Receipt, Coins, PiggyBank } from 'lucide-react';
import type { CalculationResult } from '@/types';

interface ResultSectionProps {
  result: CalculationResult;
}

const formatRupiah = (num: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num);
};

interface ResultRowProps {
  label: string;
  amount: number;
  percent?: number;
  icon: React.ReactNode;
  type: 'positive' | 'negative' | 'neutral' | 'highlight';
}

function ResultRow({ label, amount, percent, icon, type }: ResultRowProps) {
  const typeStyles = {
    positive: {
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      text: 'text-emerald-700',
      iconBg: 'bg-emerald-100',
    },
    negative: {
      bg: 'bg-rose-50',
      border: 'border-rose-200',
      text: 'text-rose-700',
      iconBg: 'bg-rose-100',
    },
    neutral: {
      bg: 'bg-slate-50',
      border: 'border-slate-200',
      text: 'text-slate-700',
      iconBg: 'bg-slate-100',
    },
    highlight: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      text: 'text-amber-700',
      iconBg: 'bg-amber-100',
    },
  };

  const styles = typeStyles[type];

  return (
    <div className={`${styles.bg} ${styles.border} border rounded-lg p-3`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`${styles.iconBg} p-2 rounded-lg`}>
            {icon}
          </div>
          <div>
            <p className="text-xs text-slate-500">{label}</p>
            <p className={`text-base font-bold ${styles.text}`}>
              {formatRupiah(amount)}
            </p>
          </div>
        </div>
        {percent !== undefined && (
          <div className="text-right">
            <p className={`text-sm font-semibold ${styles.text}`}>
              {percent.toFixed(1)}%
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function ResultSection({ result }: ResultSectionProps) {
  return (
    <Card className="border-blue-100 shadow-md bg-gradient-to-br from-blue-50/50 to-white">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2 text-blue-700">
          <Calculator className="w-5 h-5" />
          Hasil Kalkulasi
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <ResultRow
          label="Margin"
          amount={result.margin}
          percent={result.marginPercent}
          icon={<TrendingUp className="w-4 h-4 text-emerald-600" />}
          type="positive"
        />
        
        <ResultRow
          label="Total Potongan"
          amount={result.totalPotongan}
          percent={result.totalPotonganPercent}
          icon={<TrendingDown className="w-4 h-4 text-rose-600" />}
          type="negative"
        />
        
        <ResultRow
          label="Sisa Margin"
          amount={result.sisaMargin}
          percent={result.sisaMarginPercent}
          icon={<Wallet className="w-4 h-4 text-blue-600" />}
          type="neutral"
        />
        
        <ResultRow
          label="Total Biaya"
          amount={result.totalBiaya}
          percent={result.totalBiayaPercent}
          icon={<Receipt className="w-4 h-4 text-amber-600" />}
          type="highlight"
        />
        
        <div className="border-t border-slate-200 pt-3 mt-3">
          <ResultRow
            label="Pencairan"
            amount={result.pencairan}
            icon={<Coins className="w-4 h-4 text-blue-600" />}
            type="neutral"
          />
        </div>
        
        <div className={`${result.profit >= 0 ? 'bg-emerald-100' : 'bg-rose-100'} border-2 ${result.profit >= 0 ? 'border-emerald-300' : 'border-rose-300'} rounded-xl p-4`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`${result.profit >= 0 ? 'bg-emerald-200' : 'bg-rose-200'} p-2 rounded-lg`}>
                <PiggyBank className={`w-5 h-5 ${result.profit >= 0 ? 'text-emerald-700' : 'text-rose-700'}`} />
              </div>
              <div>
                <p className={`text-sm font-semibold ${result.profit >= 0 ? 'text-emerald-800' : 'text-rose-800'}`}>
                  PROFIT BERSIH
                </p>
                <p className={`text-2xl font-bold ${result.profit >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {formatRupiah(result.profit)}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-lg font-bold ${result.profit >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                {result.profitPercent.toFixed(1)}%
              </p>
              <p className="text-xs text-slate-500">dari HPP</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
