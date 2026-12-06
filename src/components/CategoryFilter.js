// Lista horizontal de categorias para filtrar as receitas
import { FlatList, Pressable, StyleSheet, Text } from 'react-native';
import { categoryLabel } from '../services/mealApi';
import { colors } from '../theme';

export default function CategoryFilter({ categories, selected, onSelect, disabled }) {
  return (
    <FlatList
      horizontal
      data={categories}
      keyExtractor={(item) => item.idCategory}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => {
        const active = !disabled && item.strCategory === selected;
        return (
          <Pressable
            onPress={() => onSelect(item.strCategory)}
            style={[styles.chip, active && styles.chipActive]}
          >
            <Text style={[styles.text, active && styles.textActive]}>
              {categoryLabel(item.strCategory)}
            </Text>
          </Pressable>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: 16, paddingVertical: 10 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  text: { color: colors.text, fontSize: 14 },
  textActive: { color: colors.white, fontWeight: '600' },
});
