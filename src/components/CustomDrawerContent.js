// Conteúdo do Drawer lateral: cabeçalho com o usuário, rotas e botão "Sair"
import { StyleSheet, Text, View } from 'react-native';
import { DrawerContentScrollView, DrawerItem, DrawerItemList } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../hooks/useAuth';
import { logout } from '../services/authService';
import { colors } from '../theme';
import confirm from './confirm';

export default function CustomDrawerContent(props) {
  const { user, displayName } = useAuth();
  const name = displayName || 'Usuário';

  const confirmLogout = () =>
    confirm('Sair', 'Deseja realmente sair da sua conta?', 'Sair', () => logout());

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 0 }}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{name.charAt(0).toUpperCase()}</Text>
        </View>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <DrawerItemList {...props} />

      <View style={styles.divider} />
      <DrawerItem
        label="Sair"
        labelStyle={{ color: colors.danger }}
        icon={({ size }) => <Ionicons name="log-out-outline" size={size} color={colors.danger} />}
        onPress={confirmLogout}
      />
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.primary,
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  avatarText: { fontSize: 24, fontWeight: '700', color: colors.primary },
  name: { color: colors.white, fontSize: 18, fontWeight: '700' },
  email: { color: '#FFE8DC', fontSize: 13, marginTop: 2 },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 8, marginHorizontal: 16 },
});
