export interface CalculatorState {
  // Data Produk
  hpp: number;
  hargaJual: number;
  
  // Potongan (persentase)
  admin: number;
  gratisOngkirXtra: number;
  affiliate: number;
  liveXtra: number;
  cashback: number;
  coin: number;
  voucher: number;
  potonganLain1: number;
  potonganLain2: number;
  potonganLain3: number;
  
  // Biaya (nominal)
  biayaKonversi: number;
  biayaLainnya: number;
  iklan: number;
  fee: number;
}

export interface CalculationResult {
  // Margin
  margin: number;
  marginPercent: number;
  
  // Potongan
  totalPotonganPercent: number;
  totalPotongan: number;
  
  // Sisa Margin
  sisaMargin: number;
  sisaMarginPercent: number;
  
  // Biaya
  totalBiaya: number;
  totalBiayaPercent: number;
  
  // Hasil Akhir
  pencairan: number;
  profit: number;
  profitPercent: number;
  
  // Detail Potongan
  detailPotongan: {
    admin: number;
    gratisOngkirXtra: number;
    affiliate: number;
    liveXtra: number;
    cashback: number;
    coin: number;
    voucher: number;
    potonganLain1: number;
    potonganLain2: number;
    potonganLain3: number;
  };
}
