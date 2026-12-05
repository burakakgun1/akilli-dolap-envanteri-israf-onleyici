import { useEffect, useState } from 'react';
import { CalendarDays, Check, Clock3, PackagePlus, X } from 'lucide-react';
import { getDaysUntilExpiry, toDateKey } from '../utils/dateUtils';

const categories = ['Sebze/Meyve', 'Süt Ürünleri', 'Et/Tavuk', 'Bakliyat', 'Sos/Diğer'];
const units = ['adet', 'g', 'kg', 'ml', 'L', 'paket', 'demet'];

function plusDays(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return toDateKey(date);
}

function createId() {
  return globalThis.crypto?.randomUUID?.() ?? `ingredient-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function AddIngredientModal({ open, onClose, onAdd }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [quantity, setQuantity] = useState('1');
  const [unit, setUnit] = useState('adet');
  const [expiryDate, setExpiryDate] = useState(plusDays(3));
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  function handleSubmit(event) {
    event.preventDefault();
    const amount = Number(quantity);
    if (!name.trim()) { setError('Ürün adını yaz.'); return; }
    if (!Number.isFinite(amount) || amount <= 0) { setError('Miktar sıfırdan büyük olmalı.'); return; }
    if (!expiryDate || !Number.isFinite(getDaysUntilExpiry(expiryDate))) { setError('Geçerli bir son tüketim tarihi seç.'); return; }

    onAdd({
      id: createId(), name: name.trim(), category, quantity: amount, unit,
      expiryDate, addedAt: new Date().toISOString(),
    });
    setName(''); setCategory(categories[0]); setQuantity('1'); setUnit('adet'); setExpiryDate(plusDays(3)); setError('');
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/45 p-0 backdrop-blur-sm sm:items-center sm:p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="add-ingredient-title" className="max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-[2rem] border border-white/70 bg-white p-5 shadow-2xl shadow-slate-950/20 sm:rounded-[2rem] sm:p-7">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-700"><PackagePlus size={23} /></span>
            <div><h2 id="add-ingredient-title" className="text-xl font-black tracking-tight text-slate-900">Dolaba ürün ekle</h2><p className="mt-1 text-sm text-slate-500">Birlikte israfı azaltalım 🌱</p></div>
          </div>
          <button type="button" onClick={onClose} aria-label="Pencereyi kapat" className="grid h-9 w-9 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"><X size={19} /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block"><span className="mb-1.5 block text-sm font-bold text-slate-700">Ürün adı</span><input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="Örn. Domates" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white" /></label>
          <label className="block"><span className="mb-1.5 block text-sm font-bold text-slate-700">Kategori</span><select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 focus:border-emerald-400 focus:bg-white">{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
          <div className="grid grid-cols-[1fr_120px] gap-3">
            <label className="block"><span className="mb-1.5 block text-sm font-bold text-slate-700">Miktar</span><input type="number" min="0.01" step="any" value={quantity} onChange={(e) => setQuantity(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-emerald-400 focus:bg-white" /></label>
            <label className="block"><span className="mb-1.5 block text-sm font-bold text-slate-700">Birim</span><select value={unit} onChange={(e) => setUnit(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm focus:border-emerald-400 focus:bg-white">{units.map((item) => <option key={item}>{item}</option>)}</select></label>
          </div>
          <div>
            <label htmlFor="ingredient-expiry" className="mb-1.5 block text-sm font-bold text-slate-700">Son tüketim tarihi</label>
            <div className="relative"><CalendarDays size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" /><input id="ingredient-expiry" type="date" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm focus:border-emerald-400 focus:bg-white" /></div>
            {Number.isFinite(getDaysUntilExpiry(expiryDate)) && getDaysUntilExpiry(expiryDate) < 0 && <p className="mt-2 rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold leading-5 text-rose-700">Bu ürün geçmiş SKT ile kaydedilecek ve dolapta “Tarihi geçmiş” olarak görünecek.</p>}
            <div className="mt-2 flex gap-2"><button type="button" onClick={() => setExpiryDate(plusDays(3))} className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-100"><Clock3 size={13} /> +3 gün</button><button type="button" onClick={() => setExpiryDate(plusDays(7))} className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"><Clock3 size={13} /> +1 hafta</button></div>
          </div>
          {error && <p role="alert" className="text-sm font-semibold text-rose-600">{error}</p>}
          <div className="flex gap-3 pt-2"><button type="button" onClick={onClose} className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50">Vazgeç</button><button type="submit" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-700"><Check size={17} /> Ürünü kaydet</button></div>
        </form>
      </section>
    </div>
  );
}
