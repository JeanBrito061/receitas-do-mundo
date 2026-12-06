// Hook customizado: carrega categorias e receitas da API, com filtro e busca
import { useCallback, useEffect, useState } from 'react';
import { getCategories, getMealsByCategory, searchMeals } from '../services/mealApi';

export default function useMeals(initialCategory = 'Chicken') {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState('');
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  // Carrega as categorias uma única vez
  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  const loadMeals = useCallback(async () => {
    setError(null);
    const term = searchTerm.trim();
    const data = term ? await searchMeals(term) : await getMealsByCategory(selectedCategory);
    setMeals(data);
  }, [searchTerm, selectedCategory]);

  // Recarrega sempre que muda a categoria ou a busca (com pequeno atraso na digitação)
  useEffect(() => {
    let active = true;
    setLoading(true);
    const timer = setTimeout(() => {
      loadMeals()
        .catch((e) => active && setError(e.message || 'Erro ao carregar receitas'))
        .finally(() => active && setLoading(false));
    }, searchTerm ? 500 : 0);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [loadMeals, searchTerm]);

  // Puxar a lista para baixo para atualizar
  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await loadMeals();
    } catch (e) {
      setError(e.message || 'Erro ao carregar receitas');
    } finally {
      setRefreshing(false);
    }
  }, [loadMeals]);

  return {
    categories,
    selectedCategory,
    setSelectedCategory,
    searchTerm,
    setSearchTerm,
    meals,
    loading,
    refreshing,
    error,
    refresh,
  };
}
