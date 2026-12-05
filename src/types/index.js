/** @typedef {'sebze' | 'meyve' | 'süt ürünleri' | 'et' | 'deniz ürünleri' | 'bakliyat' | 'tahıl' | 'baharat' | 'diğer'} IngredientCategory */
/** @typedef {'g' | 'kg' | 'ml' | 'L' | 'adet' | 'paket' | 'demet' | 'yemek kaşığı' | 'tatlı kaşığı' | 'çay kaşığı'} IngredientUnit */
/** @typedef {'kolay' | 'orta' | 'zor'} RecipeDifficulty */
/** @typedef {'critical' | 'warning' | 'fresh' | 'expired'} FreshnessStatus */

/**
 * @typedef {Object} Ingredient
 * @property {string} id Benzersiz kayıt kimliği.
 * @property {string} name Malzeme adı.
 * @property {IngredientCategory | string} category Kategori.
 * @property {number} quantity Sıfırdan büyük miktar.
 * @property {IngredientUnit | string} unit Miktar birimi.
 * @property {string} expiryDate Son tüketim tarihi; YYYY-MM-DD.
 * @property {string} addedAt Eklenme anı; ISO 8601.
 */

/**
 * @typedef {Object} RecipeIngredient
 * @property {string} name Malzemenin görünen adı.
 * @property {number} quantity Tarif miktarı.
 * @property {string} unit Birim.
 * @property {string} [inventoryId] Envanterdeki malzeme id'si varsa.
 */

/**
 * @typedef {Object} Recipe
 * @property {string} id Benzersiz tarif kimliği.
 * @property {string} title Tarif başlığı.
 * @property {number} prepTime Dakika cinsinden hazırlık/pişirme süresi.
 * @property {RecipeDifficulty | string} difficulty Zorluk seviyesi.
 * @property {RecipeIngredient[]} ingredients Tarif malzemeleri.
 * @property {string[]} steps Uygulama adımları.
 * @property {string} imageEmoji Kartta kullanılacak emoji.
 */

export {};
