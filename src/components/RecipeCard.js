// Cartão de receita usado nas listas (Dashboard e Favoritos)
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';

export default function RecipeCard({ meal, onPress, isFavorite, onToggleFavorite }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
      onPress={onPress}
    >
      <Image source={{ uri: meal.strMealThumb }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {meal.strMeal}
        </Text>
        <Text style={styles.link}>Ver receita</Text>
      </View>
      {onToggleFavorite && (
        <Pressable onPress={onToggleFavorite} hitSlop={12} style={styles.heart}>
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={26}
            color={colors.primary}
          />
        </Pressable>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  image: { width: 80, height: 80, borderRadius: 10, backgroundColor: colors.border },
  info: { flex: 1, marginLeft: 12 },
  title: { fontSize: 16, fontWeight: '600', color: colors.text },
  link: { marginTop: 6, color: colors.primary, fontSize: 13 },
  heart: { padding: 6 },
});
