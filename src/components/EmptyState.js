// Mensagem exibida quando uma lista está vazia ou houve erro
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';

export default function EmptyState({ icon = 'restaurant-outline', message }) {
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={48} color={colors.border} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', padding: 40 },
  text: { marginTop: 12, color: colors.muted, fontSize: 15, textAlign: 'center' },
});
