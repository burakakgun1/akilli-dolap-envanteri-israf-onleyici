const STORAGE_PREFIX = 'tazekal-ai';

export const STORAGE_KEYS = Object.freeze({
  ingredients: `${STORAGE_PREFIX}:ingredients:v1`,
  recipes: `${STORAGE_PREFIX}:recipes:v1`,
  demoLoaded: `${STORAGE_PREFIX}:demo-loaded:v1`,
  rescuedCount: `${STORAGE_PREFIX}:rescued-count:v1`,
});

function getStorage() {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/** JSON verisini güvenli biçimde okur; bozuk veya erişilemeyen kayıtta fallback döner. */
export function readStorage(key, fallback) {
  const storage = getStorage();
  if (!storage) return fallback;
  try {
    const raw = storage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

/** JSON verisini yazar. Başarılıysa true, kota/izin hatasında false döner. */
export function writeStorage(key, value) {
  const storage = getStorage();
  if (!storage) return false;
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeStorage(key) {
  const storage = getStorage();
  if (!storage) return false;
  try {
    storage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

/** Demo envanterini yalnızca envanter anahtarı henüz oluşturulmadıysa yükler. */
export function seedIngredientsIfEmpty(ingredients) {
  const storage = getStorage();
  if (!storage) return false;
  try {
    if (storage.getItem(STORAGE_KEYS.ingredients) !== null) return false;
    return writeStorage(STORAGE_KEYS.ingredients, ingredients);
  } catch {
    return false;
  }
}
