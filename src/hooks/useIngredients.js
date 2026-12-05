import { useCallback } from 'react';
import { demoIngredients } from '../data/demoIngredients';
import { STORAGE_KEYS } from '../utils/storage';
import { useLocalStorage } from './useLocalStorage';

function normalizeIngredients(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((item) => item && typeof item === 'object' &&
    typeof item.id === 'string' && typeof item.name === 'string' && typeof item.category === 'string' &&
    typeof item.unit === 'string' && Number.isFinite(Number(item.quantity)) && Number(item.quantity) > 0);
}

/** Envanter CRUD işlemleri ve tek tıkla demo verisi yükleme hook'u. */
export function useIngredients() {
  const [storedIngredients, setIngredients, resetIngredients] = useLocalStorage(STORAGE_KEYS.ingredients, []);
  const ingredients = normalizeIngredients(storedIngredients);

  const addIngredient = useCallback((ingredient) => {
    setIngredients((current) => [...normalizeIngredients(current), ingredient]);
  }, [setIngredients]);

  const updateIngredient = useCallback((id, updates) => {
    setIngredients((current) => normalizeIngredients(current).map((item) => item.id === id ? { ...item, ...updates, id } : item));
  }, [setIngredients]);

  const removeIngredient = useCallback((id) => {
    setIngredients((current) => normalizeIngredients(current).filter((item) => item.id !== id));
  }, [setIngredients]);

  const loadDemoIngredients = useCallback(() => {
    setIngredients(demoIngredients);
  }, [setIngredients]);

  const clearIngredients = useCallback(() => {
    setIngredients([]);
  }, [setIngredients]);

  return {
    ingredients,
    addIngredient,
    updateIngredient,
    removeIngredient,
    loadDemoIngredients,
    clearIngredients,
    resetIngredients,
  };
}
