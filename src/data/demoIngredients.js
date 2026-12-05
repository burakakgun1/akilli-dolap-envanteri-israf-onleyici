import { toDateKey } from '../utils/dateUtils';

function offsetDate(days, today = new Date()) {
  const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + days);
  return toDateKey(date);
}

const addedAt = new Date().toISOString();

/** Her tazelik durumunu örnekleyen, tarihler bugüne göre üretilen demo envanteri. */
export const demoIngredients = [
  { id: 'demo-domates', name: 'Domates', category: 'sebze', quantity: 4, unit: 'adet', expiryDate: offsetDate(0), addedAt },
  { id: 'demo-sut', name: 'Süt', category: 'süt ürünleri', quantity: 1, unit: 'L', expiryDate: offsetDate(1), addedAt },
  { id: 'demo-ispanak', name: 'Ispanak', category: 'sebze', quantity: 1, unit: 'demet', expiryDate: offsetDate(2), addedAt },
  { id: 'demo-yogurt', name: 'Yoğurt', category: 'süt ürünleri', quantity: 500, unit: 'g', expiryDate: offsetDate(3), addedAt },
  { id: 'demo-yumurta', name: 'Yumurta', category: 'diğer', quantity: 6, unit: 'adet', expiryDate: offsetDate(7), addedAt },
  { id: 'demo-patates', name: 'Patates', category: 'sebze', quantity: 1, unit: 'kg', expiryDate: offsetDate(12), addedAt },
  { id: 'demo-maydanoz', name: 'Maydanoz', category: 'sebze', quantity: 1, unit: 'demet', expiryDate: offsetDate(-1), addedAt },
  { id: 'demo-kasar', name: 'Kaşar peyniri', category: 'süt ürünleri', quantity: 200, unit: 'g', expiryDate: offsetDate(-3), addedAt },
];

export default demoIngredients;
