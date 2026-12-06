// Tela de Favoritos: receitas salvas pelo usuário no Firestore (atualiza em tempo real)
import { FlatList, StyleSheet, View } from 'react-native';
import RecipeCard from '../components/RecipeCard';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';
import useFavorites from '../hooks/useFavorites';
import { colors } from '../theme';

export default function FavoritesScreen({ navigation }) {
  const { favorites, loading, error, isFavorite, toggleFavorite } = useFavorites();

  if (loading) return <Loading message="Carregando favoritos..." />;

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.idMeal}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            icon={error ? 'cloud-offline-outline' : 'heart-outline'}
            message={
              error
                ? `Erro ao carregar favoritos.\n${error}`
                : 'Você ainda não tem favoritos.\nToque no coração de uma receita para salvar.'
            }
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  list: { padding: 16, flexGrow: 1 },
});
