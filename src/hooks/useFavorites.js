// Hook customizado: favoritos do usuário sincronizados em tempo real com o Firestore
import { useCallback, useEffect, useState } from 'react';
import { useAuth } from './useAuth';
import { addFavorite, listenFavorites, removeFavorite } from '../services/firestoreService';

export default function useFavorites() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) {
      setFavorites([]);
      setLoading(false);
      return undefined;
    }
    setLoading(true);
    const unsubscribe = listenFavorites(
      user.uid,
      (items) => {
        setFavorites(items);
        setLoading(false);
      },
      (e) => {
        setError(e.message);
        setLoading(false);
      }
    );
    return unsubscribe; // para de escutar ao sair da tela
  }, [user]);

  const isFavorite = useCallback(
    (mealId) => favorites.some((f) => f.idMeal === mealId),
    [favorites]
  );

  const toggleFavorite = useCallback(
    async (meal) => {
      if (!user) return;
      if (isFavorite(meal.idMeal)) {
        await removeFavorite(user.uid, meal.idMeal);
      } else {
        await addFavorite(user.uid, meal);
      }
    },
    [user, isFavorite]
  );

  return { favorites, loading, error, isFavorite, toggleFavorite };
}
