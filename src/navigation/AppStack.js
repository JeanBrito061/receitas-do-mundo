// Stack Navigation das telas privadas (depois do login).
// O Drawer fica dentro da Stack, assim a tela de Detalhes abre "por cima"
// com botão de voltar, a partir de qualquer seção do Drawer.
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DrawerNavigator from './DrawerNavigator';
import DetailsScreen from '../screens/DetailsScreen';
import { colors } from '../theme';

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.white,
      }}
    >
      <Stack.Screen name="Main" component={DrawerNavigator} options={{ headerShown: false }} />
      <Stack.Screen
        name="Detalhes"
        component={DetailsScreen}
        options={({ route }) => ({ title: route.params?.title ?? 'Detalhes' })}
      />
    </Stack.Navigator>
  );
}
