/** Tarihi yerel takvim gününe göre YYYY-MM-DD biçiminde döndürür. */
export function toDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** YYYY-MM-DD değerini UTC gün numarasına çevirir; saat dilimi kaymalarını önler. */
function dateKeyToDayNumber(dateKey) {
  if (typeof dateKey !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) return NaN;
  const [year, month, day] = dateKey.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return NaN;
  return Math.floor(date.getTime() / 86_400_000);
}

/**
 * SKT'ye kalan takvim günü. Bugün 0, dün -1 olarak döner.
 * @param {string} expiryDate YYYY-MM-DD
 * @param {Date} [today] Test veya sabit tarih için bugünün yerel zamanı.
 * @returns {number} Geçersiz tarih için NaN.
 */
export function getDaysUntilExpiry(expiryDate, today = new Date()) {
  return dateKeyToDayNumber(expiryDate) - dateKeyToDayNumber(toDateKey(today));
}

/**
 * @param {string} expiryDate YYYY-MM-DD
 * @param {Date} [today]
 * @returns {'critical' | 'warning' | 'fresh' | 'expired' | 'unknown'}
 */
export function getFreshnessStatus(expiryDate, today = new Date()) {
  const days = getDaysUntilExpiry(expiryDate, today);
  if (Number.isNaN(days)) return 'unknown';
  if (days < 0) return 'expired';
  if (days <= 1) return 'critical';
  if (days <= 3) return 'warning';
  return 'fresh';
}

export const freshnessStatusLabels = Object.freeze({
  critical: 'Hemen tüket',
  warning: 'Yakında tüket',
  fresh: 'Taze',
  expired: 'Tarihi geçmiş',
  unknown: 'Tarih geçersiz',
});
