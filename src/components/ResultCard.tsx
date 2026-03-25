import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Wallet, PiggyBank, CreditCard, Coins } from 'lucide-react';

interface ResultCardProps {
  title: string;
  amount: number;
  percent?: number;
  type: 'positive' | 'negative' | 'neutral' | 'highlight';
  icon: 'margin' | 'potongan' | 'sisa' | 'biaya' | 'pencairan' | 'profit';
}

const icons = {
  margin: TrendingUp,
  potongan: TrendingDown,
  sisa: Wallet,
  biaya: CreditCard,
  pencairan: Coins,
  profit: PiggyBank,
};

const typeStyles = {
  positive: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-700',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
  },
  negative: {
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    text: 'text-rose-700',
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-600',
  },
  neutral: {
    bg: 'bg-slate-50',
    border: 'border-slate-200',
    text: 'text-slate-700',
    iconBg: 'bg-slate-100',
    iconColor: 'text-slate-600',
  },
  highlight: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-700',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
  },
};

export function ResultCard({ title, amount, percent, type, icon }: ResultCardProps) {
  const Icon = icons[icon];
  const styles = typeStyles[type];

  const formatRupiah = (num: number): string => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(num);
  };

  return (
    <Card className={`${styles.bg} ${styles.border} border`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-xs font-medium text-slate-500 mb-1">{title}</p>
            <p className={`text-lg font-bold ${styles.text}`}>
              {formatRupiah(amount)}
            </p>
            {percent !== undefined && (
              <p className="text-xs text-slate-500 mt-0.5">
                {percent.toFixed(1)}% dari HPP
              </p>
            )}
          </div>
          <div className={`${styles.iconBg} p-2 rounded-lg`}>
            <Icon className={`w-5 h-5 ${styles.iconColor}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
