// Hook customizado: busca os detalhes de uma receita pelo id
import { useEffect, useState } from 'react';
import { getMealById } from '../services/mealApi';

export default function useMealDetails(mealId) {
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    getMealById(mealId)
      .then((data) => {
        if (!active) return;
        if (data) setMeal(data);
        else setError('Receita não encontrada.');
      })
      .catch((e) => active && setError(e.message || 'Erro ao carregar a receita'))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [mealId]);

  return { meal, loading, error };
}
