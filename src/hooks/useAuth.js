// Hook customizado + Context para disponibilizar o usuário logado em todo o app
import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../../firebaseConfig';

const AuthContext = createContext({
  user: null,
  displayName: '',
  initializing: true,
  setDisplayName: () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [displayName, setDisplayName] = useState('');
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    // O Firebase avisa sempre que o usuário entra ou sai
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setDisplayName(firebaseUser?.displayName ?? '');
      setInitializing(false);
    });
    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider value={{ user, displayName, setDisplayName, initializing }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
