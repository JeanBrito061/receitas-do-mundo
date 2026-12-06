// Tela Principal (Dashboard): lista de receitas da API com filtro por categoria e busca
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import Input from '../components/Input';
import CategoryFilter from '../components/CategoryFilter';
import RecipeCard from '../components/RecipeCard';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';
import useMeals from '../hooks/useMeals';
import useFavorites from '../hooks/useFavorites';
import { useAuth } from '../hooks/useAuth';
import { categoryLabel } from '../services/mealApi';
import { colors } from '../theme';

export default function DashboardScreen({ navigation }) {
  const { displayName } = useAuth();
  const {
    categories,
    selectedCategory,
    setSelectedCategory,
    searchTerm,
    setSearchTerm,
    meals,
    loading,
    refreshing,
    error,
    refresh,
  } = useMeals();
  const { isFavorite, toggleFavorite } = useFavorites();

  const firstName = (displayName || '').split(' ')[0];
  const searching = searchTerm.trim().length > 0;

  const selectCategory = (category) => {
    setSearchTerm('');
    setSelectedCategory(category);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Olá{firstName ? `, ${firstName}` : ''}! 👋</Text>
        <Text style={styles.question}>O que vamos cozinhar hoje?</Text>
        <Input
          icon="search-outline"
          placeholder="Buscar receita (ex: pasta, cake)"
          value={searchTerm}
          onChangeText={setSearchTerm}
          autoCapitalize="none"
          returnKeyType="search"
          style={{ marginBottom: 0, marginTop: 12 }}
        />
      </View>

      <View>
        <CategoryFilter
          categories={categories}
          selected={selectedCategory}
          onSelect={selectCategory}
          disabled={searching}
        />
      </View>

      <Text style={styles.sectionTitle}>
        {searching ? `Resultados para "${searchTerm.trim()}"` : categoryLabel(selectedCategory)}
        {!loading && !error ? `  ·  ${meals.length}` : ''}
      </Text>

      {loading ? (
        <Loading message="Buscando receitas..." />
      ) : (
        <FlatList
          data={meals}
          keyExtractor={(item) => item.idMeal}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={refresh} colors={[colors.primary]} />
          }
          ListEmptyComponent={
            <EmptyState
              icon={error ? 'cloud-offline-outline' : 'search-outline'}
              message={error ? `Não foi possível carregar.\n${error}` : 'Nenhuma receita encontrada.'}
            />
          }
          renderItem={({ item }) => (
            <RecipeCard
              meal={item}
              onPress={() => navigation.navigate('Detalhes', { id: item.idMeal, title: item.strMeal })}
              isFavorite={isFavorite(item.idMeal)}
              onToggleFavorite={() => toggleFavorite(item)}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: 16, paddingTop: 16 },
  greeting: { fontSize: 22, fontWeight: '800', color: colors.text },
  question: { color: colors.muted, marginTop: 2 },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  list: { paddingHorizontal: 16, paddingBottom: 24, flexGrow: 1 },
});
