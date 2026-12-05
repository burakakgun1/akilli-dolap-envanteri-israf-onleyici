import { Leaf, Plus, RotateCcw, Sparkles, Trophy } from 'lucide-react';

export default function Navbar({ rescuedCount = 0, onAdd, onLoadDemo, onReset }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 shadow-sm shadow-slate-900/[0.02] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-3" aria-label="TazeKal AI ana sayfa">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/20">
            <Leaf size={23} strokeWidth={2.4} />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-lg font-black tracking-tight text-slate-900 sm:text-xl">TazeKal <span className="text-emerald-600">AI</span></span>
            <span className="hidden text-xs font-medium text-slate-500 sm:block">Mutfağın daha akıllı, israfın daha az</span>
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-3 py-2 sm:flex" title={`${rescuedCount} ürün tüketilerek kurtarıldı`}>
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-white text-amber-600 shadow-sm"><Trophy size={16} /></span>
            <span className="leading-tight"><span className="block text-[10px] font-bold uppercase tracking-wider text-amber-700">Kurtarılan ürün</span><span className="text-sm font-black text-amber-900">{rescuedCount} <span className="font-semibold">ürün</span></span></span>
          </div>
          <button type="button" onClick={onLoadDemo} className="hidden items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-sm font-bold text-emerald-700 transition hover:border-emerald-300 hover:bg-emerald-100 md:inline-flex">
            <Sparkles size={16} /> Örnek dolap yükle
          </button>
          <button type="button" onClick={onReset} title="Dolabı sıfırla" aria-label="Dolabı sıfırla" className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600">
            <RotateCcw size={17} />
          </button>
          <button type="button" onClick={onAdd} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-3 py-2.5 text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700 sm:px-4">
            <Plus size={18} strokeWidth={2.5} /><span className="hidden sm:inline">Ürün ekle</span><span className="sm:hidden">Ekle</span>
          </button>
        </div>
      </div>
      <div className="flex items-center justify-center gap-1.5 border-t border-slate-100 bg-amber-50/70 px-3 py-1.5 text-xs font-semibold text-amber-800 sm:hidden">
        <Trophy size={13} /> {rescuedCount} ürün kurtardın
        <button type="button" onClick={onLoadDemo} className="ml-2 inline-flex items-center gap-1 rounded-full bg-white/80 px-2 py-0.5 text-emerald-700"><Sparkles size={12} /> Demo yükle</button>
      </div>
    </header>
  );
}
