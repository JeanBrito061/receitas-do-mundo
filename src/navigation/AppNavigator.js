// Decide qual fluxo mostrar: telas de login (AuthStack) ou o app (AppStack)
import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../hooks/useAuth';
import Loading from '../components/Loading';
import AuthStack from './AuthStack';
import AppStack from './AppStack';

export default function AppNavigator() {
  const { user, initializing } = useAuth();

  // Enquanto o Firebase verifica se há uma sessão salva
  if (initializing) return <Loading message="Verificando sessão..." />;

  return <NavigationContainer>{user ? <AppStack /> : <AuthStack />}</NavigationContainer>;
}
