import { AlertCircle, Check, Clock3, Leaf, Trash2 } from 'lucide-react';
import { getDaysUntilExpiry, freshnessStatusLabels, getFreshnessStatus } from '../utils/dateUtils';

const categoryEmoji = {
  'Sebze/Meyve': '🥬', 'sebze': '🥬', 'meyve': '🍎',
  'Süt Ürünleri': '🥛', 'süt ürünleri': '🥛',
  'Et/Tavuk': '🍗', 'et': '🥩', 'tavuk': '🍗', 'deniz ürünleri': '🐟',
  'Bakliyat': '🫘', 'bakliyat': '🫘',
  'Sos/Diğer': '🫙', 'diğer': '🧺', 'tahıl': '🌾', 'baharat': '🌶️',
};

const statusStyles = {
  expired: { card: 'border-rose-200 bg-rose-50/70', badge: 'border-rose-200 bg-rose-100 text-rose-800', bar: 'bg-rose-500', icon: 'text-rose-600' },
  critical: { card: 'border-rose-200 bg-rose-50/70', badge: 'border-rose-200 bg-rose-100 text-rose-800', bar: 'bg-rose-500', icon: 'text-rose-600' },
  warning: { card: 'border-amber-200 bg-amber-50/70', badge: 'border-amber-200 bg-amber-100 text-amber-800', bar: 'bg-amber-500', icon: 'text-amber-600' },
  fresh: { card: 'border-emerald-200 bg-white', badge: 'border-emerald-200 bg-emerald-50 text-emerald-800', bar: 'bg-emerald-500', icon: 'text-emerald-600' },
  unknown: { card: 'border-slate-200 bg-white', badge: 'border-slate-200 bg-slate-100 text-slate-700', bar: 'bg-slate-400', icon: 'text-slate-500' },
};

function expiryCopy(status, days) {
  if (status === 'expired') return `${Math.abs(days)} gün önce tarihi geçti`;
  if (days === 0) return 'Bugün son gün';
  if (days === 1) return 'Son 1 gün';
  if (Number.isNaN(days)) return 'Tarih bilgisi yok';
  return `Son tüketime ${days} gün`;
}

export default function IngredientCard({ ingredient, onConsume, onDelete }) {
  const days = getDaysUntilExpiry(ingredient.expiryDate);
  const status = getFreshnessStatus(ingredient.expiryDate);
  const style = statusStyles[status] ?? statusStyles.unknown;
  const progress = Number.isNaN(days) ? 0 : Math.max(4, Math.min(100, (days / 14) * 100));
  const isUrgent = status === 'critical' || status === 'expired';
  const category = ingredient.category || 'Diğer';

  return (
    <article className={`group rounded-3xl border p-4 shadow-sm shadow-slate-900/[0.03] transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/[0.06] sm:p-5 ${style.card}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white bg-white/90 text-2xl shadow-sm" aria-hidden="true">{categoryEmoji[category] ?? '🧺'}</span>
          <div className="min-w-0"><h3 className="truncate font-extrabold text-slate-900">{ingredient.name}</h3><p className="mt-0.5 truncate text-xs font-medium text-slate-500">{category} · {ingredient.quantity} {ingredient.unit}</p></div>
        </div>
        <span className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-extrabold sm:text-[11px] ${style.badge}`}>
          {isUrgent ? <AlertCircle size={13} className={status === 'critical' ? 'animate-pulse' : ''} /> : status === 'warning' ? <Clock3 size={12} /> : <Leaf size={12} />}
          <span className="hidden sm:inline">{freshnessStatusLabels[status]}</span><span className="sm:hidden">{status === 'expired' ? 'Geçmiş' : status === 'critical' ? 'Acil' : status === 'warning' ? 'Yaklaşıyor' : status === 'fresh' ? 'Taze' : 'Bilinmiyor'}</span>
        </span>
      </div>

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs"><span className={`font-bold ${style.icon}`}>{expiryCopy(status, days)}</span><span className="font-semibold text-slate-400">SKT {ingredient.expiryDate}</span></div>
        <div className="h-2 overflow-hidden rounded-full bg-white/90" role="progressbar" aria-label={`${ingredient.name} son tüketim süresi`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}><div className={`h-full rounded-full transition-all ${style.bar}`} style={{ width: `${progress}%` }} /></div>
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-slate-200/70 pt-3">
        <button type="button" onClick={() => onConsume?.(ingredient)} className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-extrabold text-white transition hover:bg-emerald-700 focus-visible:outline-emerald-400"><Check size={15} strokeWidth={2.7} /> Tükettim <span className="hidden sm:inline">· kurtardım</span></button>
        <button type="button" onClick={() => onDelete?.(ingredient.id)} aria-label={`${ingredient.name} ürününü sil`} title="Ürünü sil" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"><Trash2 size={16} /></button>
      </div>
    </article>
  );
}
