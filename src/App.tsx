import { useCalculator } from '@/hooks/useCalculator';
import { ProductInput } from '@/sections/ProductInput';
import { PotonganInput } from '@/sections/PotonganInput';
import { BiayaInput } from '@/sections/BiayaInput';
import { ResultSection } from '@/sections/ResultSection';
import { Button } from '@/components/ui/button';
import { Calculator, RotateCcw, Sparkles } from 'lucide-react';
import { Toaster, toast } from 'sonner';

function App() {
  const { state, result, updateField, reset } = useCalculator();

  const handleReset = () => {
    reset();
    toast.success('Data berhasil direset!', {
      description: 'Semua nilai telah dikembalikan ke default.',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Toaster position="top-center" richColors />
      
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-xl">
                <Calculator className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-lg font-bold">Kalkulator Profit</h1>
                <p className="text-xs text-emerald-100">Penjual Online</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReset}
              className="text-white hover:bg-white/20"
            >
              <RotateCcw className="w-4 h-4 mr-1" />
              Reset
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 py-6 space-y-6 pb-24">
        {/* Quick Info */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-amber-800">
                Tips Menggunakan
              </p>
              <p className="text-xs text-amber-700 mt-1">
                Masukkan HPP dan Harga Jual, lalu atur persentase potongan marketplace dan biaya operasional. Profit akan dihitung otomatis!
              </p>
            </div>
          </div>
        </div>

        {/* Input Sections */}
        <ProductInput state={state} onUpdate={updateField} />
        <PotonganInput state={state} onUpdate={updateField} />
        <BiayaInput state={state} onUpdate={updateField} />

        {/* Results */}
        <ResultSection result={result} />
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 py-3 px-4">
        <div className="max-w-md mx-auto text-center">
          <p className="text-xs text-slate-500">
            Kalkulator Profit Penjual v1.0
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
