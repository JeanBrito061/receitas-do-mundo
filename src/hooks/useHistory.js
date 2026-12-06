// Hook customizado: últimas receitas vistas pelo usuário (Firestore)
import { useEffect, useState } from 'react';
import { useAuth } from './useAuth';
import { listenHistory } from '../services/firestoreService';

export default function useHistory(max = 10) {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setHistory([]);
      setLoading(false);
      return undefined;
    }
    setLoading(true);
    const unsubscribe = listenHistory(
      user.uid,
      (items) => {
        setHistory(items);
        setLoading(false);
      },
      () => setLoading(false),
      max
    );
    return unsubscribe;
  }, [user, max]);

  return { history, loading };
}
