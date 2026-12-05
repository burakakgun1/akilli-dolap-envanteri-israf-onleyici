import { useMemo, useState } from 'react';
import { Filter, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import IngredientCard from './IngredientCard';
import { getDaysUntilExpiry, getFreshnessStatus } from '../utils/dateUtils';

const statusFilters = [
  { id: 'all', label: 'Tümü' }, { id: 'critical', label: 'Acil' },
  { id: 'warning', label: 'Yaklaşıyor' }, { id: 'fresh', label: 'Taze' }, { id: 'expired', label: 'Tarihi geçmiş' },
];

const categoryFilters = ['Tüm kategoriler', 'Sebze/Meyve', 'Süt Ürünleri', 'Et/Tavuk', 'Bakliyat', 'Sos/Diğer'];

function isInCategory(itemCategory = '', filter) {
  const category = itemCategory.toLocaleLowerCase('tr');
  if (filter === 'Sebze/Meyve') return ['sebze', 'meyve', 'sebze/meyve'].includes(category);
  if (filter === 'Süt Ürünleri') return ['süt ürünleri', 'sut urunleri'].includes(category);
  if (filter === 'Et/Tavuk') return ['et', 'tavuk', 'et/tavuk', 'deniz ürünleri'].includes(category);
  if (filter === 'Bakliyat') return category === 'bakliyat';
  if (filter === 'Sos/Diğer') return ['sos/diğer', 'diğer', 'baharat', 'tahıl'].includes(category);
  return true;
}

export default function IngredientGrid({ ingredients = [], onConsume, onDelete, onAdd }) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('Tüm kategoriler');

  const visibleIngredients = useMemo(() => ingredients
    .map((item) => ({ ...item, status: getFreshnessStatus(item.expiryDate) }))
    .filter((item) => {
      const matchesQuery = `${item.name} ${item.category}`.toLocaleLowerCase('tr').includes(query.trim().toLocaleLowerCase('tr'));
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter || (statusFilter === 'critical' && item.status === 'expired');
      const matchesCategory = categoryFilter === 'Tüm kategoriler' || isInCategory(item.category, categoryFilter);
      return matchesQuery && matchesStatus && matchesCategory;
    })
    .sort((a, b) => getDaysUntilExpiry(a.expiryDate) - getDaysUntilExpiry(b.expiryDate)),
  [ingredients, query, statusFilter, categoryFilter]);

  return (
    <section aria-labelledby="ingredients-title" className="mt-8">
      <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div><div className="flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-100 text-emerald-700"><Filter size={17} /></span><h2 id="ingredients-title" className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">Dolabımdaki ürünler</h2><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-extrabold text-slate-600">{visibleIngredients.length}</span></div><p className="mt-1.5 text-sm text-slate-500">Önce tüketilmesi gerekenler en üstte.</p></div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="relative flex-1 sm:min-w-56"><Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" /><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ürün ara..." aria-label="Ürün ara" className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm shadow-sm placeholder:text-slate-400 focus:border-emerald-400" /></label>
          <label className="relative"><SlidersHorizontal size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><select aria-label="Kategoriye göre filtrele" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-sm font-semibold text-slate-700 shadow-sm focus:border-emerald-400 sm:w-48">{categoryFilters.map((item) => <option key={item}>{item}</option>)}</select></label>
        </div>
      </div>

      <div className="mb-4 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Tazelik durumuna göre filtrele">
        {statusFilters.map((filter) => <button type="button" key={filter.id} onClick={() => setStatusFilter(filter.id)} aria-pressed={statusFilter === filter.id} className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-bold transition ${statusFilter === filter.id ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm shadow-emerald-600/20' : 'border-slate-200 bg-white text-slate-600 hover:border-emerald-200 hover:text-emerald-700'}`}>{filter.label}</button>)}
      </div>

      {visibleIngredients.length > 0 ? <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">{visibleIngredients.map((ingredient) => <IngredientCard key={ingredient.id} ingredient={ingredient} onConsume={onConsume} onDelete={onDelete} />)}</div> : (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center shadow-sm"><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-600"><Sparkles size={25} /></span><h3 className="mt-4 text-lg font-extrabold text-slate-900">{ingredients.length ? 'Bu filtrede ürün bulunamadı' : 'Dolabın henüz boş görünüyor'}</h3><p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">{ingredients.length ? 'Aramanı veya filtrelerini değiştirip tekrar bakabilirsin.' : 'İlk ürününü ekle ya da örnek dolabı yükleyerek keşfetmeye başla.'}</p>{!ingredients.length && <button type="button" onClick={onAdd} className="mt-5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700">İlk ürünü ekle</button>}</div>
      )}
    </section>
  );
}
