import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, ChefHat, Check, CheckCircle2, Clock3, Flame, Leaf, Minus, Plus, Sparkles, Trophy, X } from 'lucide-react';
import { matchRecipes } from '../utils/recipeMatcher';

function RecipeSuggestionCard({ suggestion, selected, onSelect }) {
  const { recipe, matchPercentage, matchedIngredients, missingIngredients, rescuedIngredients } = suggestion;
  return (
    <article className={`overflow-hidden rounded-2xl border transition ${selected ? 'border-emerald-300 bg-white shadow-md shadow-emerald-900/5' : 'border-slate-200 bg-white/80 hover:border-emerald-200'}`}>
      <button type="button" onClick={onSelect} aria-expanded={selected} className="w-full p-4 text-left">
        <div className="flex items-start gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald-50 text-2xl">{recipe.imageEmoji || '🍽️'}</span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2"><h3 className="font-extrabold text-slate-900">{recipe.title}</h3><span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-black text-emerald-800">%{matchPercentage} malzeme uyumu</span></div>
            <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-500"><Clock3 size={13} /> {recipe.prepTime} dk <span>·</span> {recipe.difficulty}</p>
            {rescuedIngredients.length > 0 && <p className="mt-2 inline-flex max-w-full items-center gap-1.5 rounded-lg bg-rose-50 px-2 py-1 text-xs font-bold text-rose-700"><Flame size={13} className="shrink-0" /><span className="truncate">{rescuedIngredients.length} acil ürünü kurtarır: {rescuedIngredients.map((match) => match.inventoryIngredient.name).join(', ')}</span></p>}
          </div>
          <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-500">{selected ? <Minus size={15} /> : <Plus size={15} />}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {matchedIngredients.map(({ recipeIngredient, inventoryIngredient }) => <span key={`${recipe.id}-have-${inventoryIngredient.id}`} className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-800"><Check size={12} />{inventoryIngredient.name}<span className="text-emerald-600/70">({recipeIngredient.quantity} {recipeIngredient.unit})</span></span>)}
          {missingIngredients.map((ingredient, index) => <span key={`${recipe.id}-missing-${index}`} className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-500"><span className="text-amber-600">+</span>{ingredient.name}</span>)}
        </div>
      </button>

      {selected && <div className="border-t border-slate-100 px-4 pb-4 pt-3">
        <div className="mb-4 flex items-center justify-between"><h4 className="text-sm font-extrabold text-slate-800">Yapılışı</h4><span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600">{recipe.steps.length} adım</span></div>
        <ol className="space-y-3">{recipe.steps.map((step, index) => <li key={`${recipe.id}-step-${index}`} className="flex gap-3 text-sm leading-5 text-slate-600"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-100 text-xs font-black text-emerald-800">{index + 1}</span><span className="pt-0.5">{step}</span></li>)}</ol>
        {missingIngredients.length > 0 && <div className="mt-4 flex gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900"><AlertTriangle size={15} className="mt-0.5 shrink-0" /><p><strong>Eksik malzemeler:</strong> {missingIngredients.map((ingredient) => ingredient.name).join(', ')}. Tarif için bunları da temin etmen gerekebilir.</p></div>}
      </div>}
    </article>
  );
}

export default function RecipeSuggestionsModal({ open, ingredients = [], onClose, onCook }) {
  const suggestions = useMemo(() => matchRecipes(ingredients), [ingredients]);
  const [selectedId, setSelectedId] = useState(null);
  const selectedSuggestion = suggestions.find((suggestion) => suggestion.recipe.id === selectedId) ?? suggestions[0];

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose?.(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  function handleCook() {
    if (!selectedSuggestion) return;
    onCook?.(selectedSuggestion);
    onClose?.();
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose?.(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="recipe-drawer-title" className="flex h-full w-full max-w-2xl flex-col border-l border-white/70 bg-[#F8FAFC] shadow-2xl shadow-slate-950/20">
        <header className="flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-5 py-5 sm:px-7">
          <div className="flex min-w-0 items-center gap-3"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/20"><ChefHat size={23} /></span><div className="min-w-0"><p className="text-[10px] font-black uppercase tracking-[0.18em] text-emerald-700">TazeKal mutfak asistanı</p><h2 id="recipe-drawer-title" className="mt-0.5 break-words text-xl font-black tracking-tight text-slate-900 sm:text-2xl">Bugün ne pişirsek?</h2></div></div>
          <button type="button" onClick={onClose} aria-label="Tarif önerilerini kapat" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"><X size={20} /></button>
        </header>

        {suggestions.length > 0 ? <>
          <div className="flex items-center gap-2 border-b border-emerald-100 bg-emerald-50/80 px-5 py-3 text-sm font-semibold text-emerald-900 sm:px-7"><Sparkles size={16} className="shrink-0 text-emerald-600" /><p>Öneriler dolabındaki ürünlere ve SKT'si yaklaşan malzemelere göre sıralandı.</p></div>
          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4 sm:p-6">
            <div className="mb-1 flex items-center justify-between"><p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Sana uygun {suggestions.length} tarif</p><span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700"><Flame size={13} /> Önce acil ürünler</span></div>
            {suggestions.map((suggestion) => <RecipeSuggestionCard key={suggestion.recipe.id} suggestion={suggestion} selected={selectedSuggestion?.recipe.id === suggestion.recipe.id} onSelect={() => setSelectedId(suggestion.recipe.id)} />)}
          </div>
          <footer className="border-t border-slate-200 bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
            {selectedSuggestion && <div className="mb-3 flex items-center justify-between gap-3 text-xs"><span className="inline-flex items-center gap-1.5 font-semibold text-slate-500"><CheckCircle2 size={15} className="text-emerald-600" /> {selectedSuggestion.matchedIngredients.length} malzeme dolabından düşecek</span><span className="inline-flex items-center gap-1 font-extrabold text-amber-700"><Trophy size={14} /> Sayaç +{selectedSuggestion.matchedIngredients.length}</span></div>}
            <button type="button" onClick={handleCook} disabled={!selectedSuggestion} className="inline-flex w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-2xl bg-emerald-600 px-3 py-3.5 text-center text-sm font-extrabold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50 sm:px-4"><CheckCircle2 size={18} /> <span>Bu Tarifi Pişirdim</span><span className="text-xs font-semibold text-emerald-100 sm:text-sm">(Kullanılanları Dolaptan Düş)</span></button>
          </footer>
        </> : <div className="m-auto max-w-sm px-6 py-10 text-center"><span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-amber-50 text-amber-600"><Leaf size={28} /></span><h3 className="mt-4 text-lg font-black text-slate-900">Öneri için biraz malzeme lazım</h3><p className="mt-2 text-sm leading-6 text-slate-500">Dolabında tarif havuzuyla eşleşen ürün bulamadım. Birkaç malzeme ekleyince sana uygun tarifleri sıralayacağım.</p><button type="button" onClick={onClose} className="mt-5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700">Dolaba dön</button></div>}
      </section>
    </div>
  );
}
