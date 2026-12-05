import { AlertTriangle, Archive, Clock3, Trophy } from 'lucide-react';
import { getFreshnessStatus } from '../utils/dateUtils';

const cards = [
  { key: 'total', title: 'Toplam ürün', caption: 'Dolabındaki kayıtlı ürünler', icon: Archive, tone: 'slate' },
  { key: 'critical', title: 'Acil tüketilecek', caption: 'Bugün veya yarın tüket', icon: AlertTriangle, tone: 'rose' },
  { key: 'warning', title: 'Yaklaşanlar', caption: 'Önümüzdeki 2–3 gün', icon: Clock3, tone: 'amber' },
  { key: 'rescued', title: 'Kurtarılan ürün skoru', caption: 'Her tüketim +10 puan', icon: Trophy, tone: 'emerald' },
];

const tones = {
  slate: { card: 'border-slate-200 bg-white', icon: 'bg-slate-50 text-slate-500' },
  rose: { card: 'border-rose-200 bg-rose-50', icon: 'bg-white text-rose-600' },
  amber: { card: 'border-amber-200 bg-amber-50', icon: 'bg-white text-amber-600' },
  emerald: { card: 'border-emerald-200 bg-emerald-50', icon: 'bg-white text-emerald-600' },
};

export default function StatsOverview({ ingredients = [], rescuedCount = 0 }) {
  const stats = {
    total: ingredients.length,
    critical: ingredients.filter((item) => ['critical', 'expired'].includes(getFreshnessStatus(item.expiryDate))).length,
    warning: ingredients.filter((item) => getFreshnessStatus(item.expiryDate) === 'warning').length,
    rescued: rescuedCount * 10,
  };

  return (
    <section aria-label="Dolap özeti" className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      {cards.map(({ key, title, caption, icon: Icon, tone }) => (
        <article key={key} className={`rounded-3xl border p-4 shadow-sm shadow-slate-900/[0.03] transition hover:-translate-y-0.5 hover:shadow-md sm:p-5 ${tones[tone].card}`}>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-bold leading-5 text-slate-500 sm:text-sm">{title}</p>
              <p className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">{stats[key]}{key === 'rescued' && <span className="ml-1 text-base font-extrabold text-emerald-600">puan</span>}</p>
            </div>
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl ${tones[tone].icon}`}>
              <Icon size={19} />
            </span>
          </div>
          <p className="mt-2 text-[11px] font-medium text-slate-500 sm:text-xs">{caption}</p>
        </article>
      ))}
    </section>
  );
}
