import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChefHat, CheckCircle2, Heart, Refrigerator } from 'lucide-react';
import AddIngredientModal from './components/AddIngredientModal';
import IngredientGrid from './components/IngredientGrid';
import Navbar from './components/Navbar';
import RecipeSuggestionsModal from './components/RecipeSuggestionsModal';
import StatsOverview from './components/StatsOverview';
import { useIngredients } from './hooks/useIngredients';
import { useLocalStorage } from './hooks/useLocalStorage';
import { STORAGE_KEYS } from './utils/storage';
import { getFreshnessStatus } from './utils/dateUtils';

export default function App() {
  const { ingredients, addIngredient, updateIngredient, removeIngredient, loadDemoIngredients, clearIngredients } = useIngredients();
  const [storedRescuedCount, setRescuedCount] = useLocalStorage(STORAGE_KEYS.rescuedCount, 0);
  const rescuedCount = Number.isFinite(storedRescuedCount) && storedRescuedCount >= 0 ? storedRescuedCount : 0;
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isRecipesOpen, setIsRecipesOpen] = useState(false);
  const [cookToast, setCookToast] = useState('');

  const ingredientsWithStatus = useMemo(() => ingredients.map((item) => ({ ...item, status: getFreshnessStatus(item.expiryDate) })), [ingredients]);
  const handleAdd = useCallback((ingredient) => addIngredient(ingredient), [addIngredient]);
  const handleConsume = useCallback((ingredient) => {
    removeIngredient(ingredient.id);
    setRescuedCount((count) => (Number.isFinite(count) && count >= 0 ? count : 0) + 1);
  }, [removeIngredient, setRescuedCount]);
  const handleCookRecipe = useCallback((suggestion) => {
    let usedCount = 0;

    for (const match of suggestion.matchedIngredients) {
      const current = ingredients.find((item) => item.id === match.inventoryIngredient.id);
      if (!current) continue;

      const recipeNeed = match.recipeIngredient;
      const inventoryUnit = String(current.unit).toLocaleLowerCase('tr-TR');
      const recipeUnit = String(recipeNeed.unit).toLocaleLowerCase('tr-TR');
      const mass = { g: 1, kg: 1000 };
      const volume = { ml: 1, l: 1000 };
      let deduction;

      if (inventoryUnit === recipeUnit) {
        deduction = recipeNeed.quantity;
      } else if (mass[inventoryUnit] && mass[recipeUnit]) {
        deduction = recipeNeed.quantity * mass[recipeUnit] / mass[inventoryUnit];
      } else if (volume[inventoryUnit] && volume[recipeUnit]) {
        deduction = recipeNeed.quantity * volume[recipeUnit] / volume[inventoryUnit];
      } else {
        // Birimler karşılaştırılamıyorsa küsuratlı ve yanlış bir düşüm yapmamak için eşleşen stok satırını tüket.
        deduction = current.quantity;
      }

      const remaining = Math.max(0, current.quantity - Math.min(current.quantity, deduction));
      if (remaining <= 0) removeIngredient(current.id);
      else updateIngredient(current.id, { quantity: Number(remaining.toFixed(3)) });
      usedCount += 1;
    }

    if (usedCount > 0) {
      setRescuedCount((count) => (Number.isFinite(count) && count >= 0 ? count : 0) + usedCount);
      setCookToast(`${suggestion.recipe.title} hazır! ${usedCount} malzeme dolaptan düşüldü.`);
    } else {
      setCookToast('Bu tarifin malzemeleri artık dolapta görünmüyor.');
    }
  }, [ingredients, removeIngredient, setRescuedCount, updateIngredient]);

  useEffect(() => {
    if (!cookToast) return undefined;
    const timeout = window.setTimeout(() => setCookToast(''), 4200);
    return () => window.clearTimeout(timeout);
  }, [cookToast]);
  const handleReset = useCallback(() => {
    clearIngredients();
    setRescuedCount(0);
  }, [clearIngredients, setRescuedCount]);

  const todayLabel = new Intl.DateTimeFormat('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());

  return (
    <div id="top" className="min-h-screen bg-[#F8FAFC]">
      <Navbar rescuedCount={rescuedCount} onAdd={() => setIsAddOpen(true)} onLoadDemo={loadDemoIngredients} onReset={handleReset} />
      <main className="mx-auto max-w-7xl px-4 pb-12 pt-7 sm:px-6 sm:pt-10 lg:px-8">
        <section className="mb-7 flex flex-col justify-between gap-5 sm:mb-8 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">{todayLabel}</p>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">Merhaba, mutfak dostu <span aria-hidden="true">👋</span></h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">Dolabındakileri takip et, tazeliği kaçırma. Küçük adımlar, daha az gıda israfı demek.</p>
          </div>
          <div className="flex flex-col items-stretch gap-2 sm:items-end">
            <button type="button" onClick={() => setIsRecipesOpen(true)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-extrabold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700"><ChefHat size={17} /> Bana tarif öner</button>
            <div className="hidden items-center gap-2 rounded-2xl border border-emerald-100 bg-white px-4 py-3 text-sm font-bold text-emerald-800 shadow-sm sm:flex"><Heart size={17} className="fill-emerald-100" /> Bugün de iyilik mutfakta başlar</div>
          </div>
        </section>

        <StatsOverview ingredients={ingredientsWithStatus} rescuedCount={rescuedCount} />

        <div className="mt-6 flex items-center gap-3 rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-50 to-white p-4 sm:px-5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-xl shadow-sm" aria-hidden="true">💡</span>
          <p className="text-sm leading-5 text-emerald-950"><span className="font-extrabold">Akıllı ipucu:</span> Ürünlerini son tüketim tarihine göre takip et. Önce süresi yaklaşanları kullanarak israfın önüne geçebilirsin.</p>
          <Refrigerator className="ml-auto hidden shrink-0 text-emerald-300 sm:block" size={25} />
        </div>

        <IngredientGrid ingredients={ingredients} onConsume={handleConsume} onDelete={removeIngredient} onAdd={() => setIsAddOpen(true)} />
      </main>
      <footer className="border-t border-slate-200/80 bg-white/70 px-4 py-5 text-center text-xs font-medium text-slate-400">TazeKal AI <span className="mx-1">·</span> Tazeliği koru, israfı azalt <span aria-hidden="true">🌿</span></footer>

      <AddIngredientModal open={isAddOpen} onClose={() => setIsAddOpen(false)} onAdd={handleAdd} />
      <RecipeSuggestionsModal open={isRecipesOpen} ingredients={ingredients} onClose={() => setIsRecipesOpen(false)} onCook={handleCookRecipe} />
      {cookToast && <div role="status" className="fixed bottom-5 left-1/2 z-[60] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-3 rounded-2xl border border-emerald-200 bg-white px-4 py-3.5 text-sm font-bold text-emerald-900 shadow-xl shadow-slate-900/10"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-emerald-100 text-emerald-700"><CheckCircle2 size={18} /></span>{cookToast}</div>}
    </div>
  );
}
