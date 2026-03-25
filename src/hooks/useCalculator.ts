import { useState, useMemo, useCallback } from 'react';
import type { CalculatorState, CalculationResult } from '@/types';

const defaultState: CalculatorState = {
  hpp: 50000,
  hargaJual: 85000,
  admin: 8,
  gratisOngkirXtra: 4,
  affiliate: 0,
  liveXtra: 0,
  cashback: 2,
  coin: 0,
  voucher: 0,
  potonganLain1: 0,
  potonganLain2: 0,
  potonganLain3: 0,
  biayaKonversi: 7500,
  biayaLainnya: 1250,
  iklan: 0,
  fee: 0,
};

export function useCalculator() {
  const [state, setState] = useState<CalculatorState>(defaultState);

  const updateField = useCallback(<K extends keyof CalculatorState>(
    field: K,
    value: number
  ) => {
    setState(prev => ({ ...prev, [field]: value }));
  }, []);

  const reset = useCallback(() => {
    setState(defaultState);
  }, []);

  const result: CalculationResult = useMemo(() => {
    const { hpp, hargaJual } = state;
    
    // Margin
    const margin = hargaJual - hpp;
    const marginPercent = hpp > 0 ? (margin / hpp) * 100 : 0;
    
    // Detail Potongan (dalam rupiah)
    const detailPotongan = {
      admin: (state.admin / 100) * hargaJual,
      gratisOngkirXtra: (state.gratisOngkirXtra / 100) * hargaJual,
      affiliate: (state.affiliate / 100) * hargaJual,
      liveXtra: (state.liveXtra / 100) * hargaJual,
      cashback: (state.cashback / 100) * hargaJual,
      coin: (state.coin / 100) * hargaJual,
      voucher: (state.voucher / 100) * hargaJual,
      potonganLain1: (state.potonganLain1 / 100) * hargaJual,
      potonganLain2: (state.potonganLain2 / 100) * hargaJual,
      potonganLain3: (state.potonganLain3 / 100) * hargaJual,
    };
    
    // Total Potongan
    const totalPotonganPercent = 
      state.admin + 
      state.gratisOngkirXtra + 
      state.affiliate + 
      state.liveXtra + 
      state.cashback + 
      state.coin + 
      state.voucher + 
      state.potonganLain1 + 
      state.potonganLain2 + 
      state.potonganLain3;
    
    const totalPotongan = Object.values(detailPotongan).reduce((a, b) => a + b, 0);
    
    // Sisa Margin
    const sisaMargin = margin - totalPotongan;
    const sisaMarginPercent = hpp > 0 ? (sisaMargin / hpp) * 100 : 0;
    
    // Total Biaya
    const totalBiaya = state.biayaKonversi + state.biayaLainnya + state.iklan + state.fee;
    const totalBiayaPercent = hpp > 0 ? (totalBiaya / hpp) * 100 : 0;
    
    // Hasil Akhir
    const pencairan = hargaJual - totalPotongan;
    const profit = sisaMargin - totalBiaya;
    const profitPercent = hpp > 0 ? (profit / hpp) * 100 : 0;
    
    return {
      margin,
      marginPercent,
      totalPotonganPercent,
      totalPotongan,
      sisaMargin,
      sisaMarginPercent,
      totalBiaya,
      totalBiayaPercent,
      pencairan,
      profit,
      profitPercent,
      detailPotongan,
    };
  }, [state]);

  return {
    state,
    result,
    updateField,
    reset,
  };
}
