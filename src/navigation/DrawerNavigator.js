// Drawer Navigation: menu lateral com Início, Favoritos, Perfil e Sair
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import DashboardScreen from '../screens/DashboardScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import CustomDrawerContent from '../components/CustomDrawerContent';
import { colors } from '../theme';

const Drawer = createDrawerNavigator();

const drawerIcon =
  (name) =>
  ({ color, size, focused }) => (
    <Ionicons name={focused ? name : `${name}-outline`} size={size} color={color} />
  );

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      initialRouteName="Inicio"
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.white,
        drawerActiveTintColor: colors.primary,
        drawerActiveBackgroundColor: '#FFE8DC',
        drawerInactiveTintColor: colors.text,
      }}
    >
      <Drawer.Screen
        name="Inicio"
        component={DashboardScreen}
        options={{ title: 'Início', drawerIcon: drawerIcon('home') }}
      />
      <Drawer.Screen
        name="Favoritos"
        component={FavoritesScreen}
        options={{ title: 'Favoritos', drawerIcon: drawerIcon('heart') }}
      />
      <Drawer.Screen
        name="Perfil"
        component={ProfileScreen}
        options={{ title: 'Perfil', drawerIcon: drawerIcon('person') }}
      />
    </Drawer.Navigator>
  );
}
