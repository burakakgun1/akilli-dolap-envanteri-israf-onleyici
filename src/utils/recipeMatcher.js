import { recipes } from '../data/recipes';
import { getDaysUntilExpiry } from './dateUtils';

function normalizeIngredientName(name = '') {
  return String(name)
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

const canonicalNames = new Map([
  ['yumurtasarisi', 'yumurta'],
  ['tavukgogsu', 'tavuk'],
  ['tavuk', 'tavuk'],
  ['yesilbiber', 'biber'],
  ['kapyabiber', 'biber'],
]);

function canonicalize(name) {
  const normalized = normalizeIngredientName(name);
  return canonicalNames.get(normalized) ?? normalized;
}

function findInventoryMatch(recipeIngredient, inventory, usedIds) {
  const target = canonicalize(recipeIngredient.name);
  return inventory.find((item) => !usedIds.has(item.id) && canonicalize(item.name) === target);
}

/**
 * Envanterde karşılığı bulunan tarifleri malzeme uyumu ve SKT önceliğine göre
 * sıralar. 0–3 günü kalan, yani henüz tüketim süresi geçmemiş ürünler kurtarma
 * adayıdır; tarihi geçmiş ürünler hiçbir zaman acil kurtarma rozeti almaz.
 *
 * @param {Array} inventory
 * @param {Array} [recipePool]
 * @param {Date} [today]
 * @returns {Array<{recipe: Object, matchPercentage: number, matchedIngredients: Array, missingIngredients: Array, rescuedIngredients: Array, priorityScore: number}>}
 */
export function matchRecipes(inventory = [], recipePool = recipes, today = new Date()) {
  const availableInventory = (Array.isArray(inventory) ? inventory : []).filter((item) => {
    const days = getDaysUntilExpiry(item.expiryDate, today);
    return Number.isNaN(days) || days >= 0;
  });

  return recipePool
    .map((recipe) => {
      const usedIds = new Set();
      const matchedIngredients = [];
      const missingIngredients = [];

      for (const recipeIngredient of recipe.ingredients ?? []) {
        const inventoryIngredient = findInventoryMatch(recipeIngredient, availableInventory, usedIds);
        if (!inventoryIngredient) {
          missingIngredients.push(recipeIngredient);
          continue;
        }

        usedIds.add(inventoryIngredient.id);
        const daysUntilExpiry = getDaysUntilExpiry(inventoryIngredient.expiryDate, today);
        matchedIngredients.push({
          recipeIngredient,
          inventoryIngredient,
          daysUntilExpiry,
          isUrgent: daysUntilExpiry >= 0 && daysUntilExpiry <= 3,
        });
      }

      const total = recipe.ingredients?.length ?? 0;
      const matchPercentage = total ? Math.round((matchedIngredients.length / total) * 100) : 0;
      const rescuedIngredients = matchedIngredients.filter((match) => match.isUrgent);
      const priorityScore = matchPercentage + Math.min(rescuedIngredients.length * 15, 45);

      return { recipe, matchPercentage, matchedIngredients, missingIngredients, rescuedIngredients, priorityScore };
    })
    .filter((suggestion) => suggestion.matchedIngredients.length > 0)
    .sort((a, b) => b.priorityScore - a.priorityScore || b.matchPercentage - a.matchPercentage || a.recipe.prepTime - b.recipe.prepTime);
}

export { normalizeIngredientName };
