// Tela de Detalhes: ingredientes, modo de preparo e botão de favoritar
import { useEffect, useLayoutEffect } from 'react';
import { Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';
import Button from '../components/Button';
import useMealDetails from '../hooks/useMealDetails';
import useFavorites from '../hooks/useFavorites';
import { useAuth } from '../hooks/useAuth';
import { addToHistory } from '../services/firestoreService';
import { categoryLabel, extractIngredients } from '../services/mealApi';
import { colors } from '../theme';

export default function DetailsScreen({ route, navigation }) {
  const { id } = route.params;
  const { user } = useAuth();
  const { meal, loading, error } = useMealDetails(id);
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = meal ? isFavorite(meal.idMeal) : false;

  // Salva no histórico do usuário (Firestore) quando a receita é carregada
  useEffect(() => {
    if (meal && user) {
      addToHistory(user.uid, meal).catch(() => {});
    }
  }, [meal, user]);

  // Botão de favorito no cabeçalho da Stack
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () =>
        meal ? (
          <Pressable onPress={() => toggleFavorite(meal)} hitSlop={12}>
            <Ionicons name={favorite ? 'heart' : 'heart-outline'} size={24} color={colors.white} />
          </Pressable>
        ) : null,
    });
  }, [navigation, meal, favorite, toggleFavorite]);

  if (loading) return <Loading message="Carregando receita..." />;
  if (error || !meal) return <EmptyState icon="alert-circle-outline" message={error} />;

  const ingredients = extractIngredients(meal);
  const steps = (meal.strInstructions || '')
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter((s) => s && !/^step\s*\d+$/i.test(s));

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 32 }}>
      <Image source={{ uri: meal.strMealThumb }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.title}>{meal.strMeal}</Text>
        <View style={styles.tags}>
          {!!meal.strCategory && <Tag icon="pricetag-outline" text={categoryLabel(meal.strCategory)} />}
          {!!meal.strArea && <Tag icon="earth-outline" text={meal.strArea} />}
        </View>

        <Button
          title={favorite ? '★ Remover dos favoritos' : '☆ Adicionar aos favoritos'}
          variant={favorite ? 'outline' : 'primary'}
          onPress={() => toggleFavorite(meal)}
          style={{ marginVertical: 12 }}
        />

        <Text style={styles.section}>Ingredientes ({ingredients.length})</Text>
        {ingredients.map((ing, index) => (
          <View key={`${ing.name}-${index}`} style={styles.ingredient}>
            <Ionicons name="ellipse" size={8} color={colors.primary} />
            <Text style={styles.ingredientText}>
              <Text style={{ fontWeight: '600' }}>{ing.name}</Text>
              {ing.measure ? ` — ${ing.measure}` : ''}
            </Text>
          </View>
        ))}

        <Text style={styles.section}>Modo de preparo</Text>
        {steps.map((step, index) => (
          <View key={index} style={styles.step}>
            <Text style={styles.stepNumber}>{index + 1}</Text>
            <Text style={styles.stepText}>{step}</Text>
          </View>
        ))}

        {!!meal.strYoutube && (
          <Button
            title="Ver vídeo no YouTube"
            variant="outline"
            onPress={() => Linking.openURL(meal.strYoutube)}
            style={{ marginTop: 16 }}
          />
        )}
      </View>
    </ScrollView>
  );
}

function Tag({ icon, text }) {
  return (
    <View style={styles.tag}>
      <Ionicons name={icon} size={14} color={colors.primary} />
      <Text style={styles.tagText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  image: { width: '100%', height: 260, backgroundColor: colors.border },
  content: { padding: 16 },
  title: { fontSize: 24, fontWeight: '800', color: colors.text },
  tags: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFE8DC',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 6,
  },
  tagText: { marginLeft: 4, color: colors.primaryDark, fontSize: 13 },
  section: { fontSize: 18, fontWeight: '700', color: colors.text, marginTop: 16, marginBottom: 8 },
  ingredient: { flexDirection: 'row', alignItems: 'center', paddingVertical: 4 },
  ingredientText: { marginLeft: 10, fontSize: 15, color: colors.text, flex: 1 },
  step: { flexDirection: 'row', marginBottom: 10 },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    color: colors.white,
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: '700',
    marginRight: 10,
    overflow: 'hidden',
  },
  stepText: { flex: 1, fontSize: 15, lineHeight: 22, color: colors.text },
});
