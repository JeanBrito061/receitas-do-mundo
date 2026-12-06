// Serviço de acesso à API pública TheMealDB (gratuita, sem chave)
// Documentação: https://www.themealdb.com/api.php
const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

async function request(path) {
  const response = await fetch(`${BASE_URL}${path}`);
  if (!response.ok) {
    throw new Error(`Erro ${response.status} ao acessar a API`);
  }
  return response.json();
}

// Lista de categorias (Beef, Chicken, Dessert...)
export async function getCategories() {
  const data = await request('/categories.php');
  return data.categories ?? [];
}

// Receitas de uma categoria (retorna id, nome e foto)
export async function getMealsByCategory(category) {
  const data = await request(`/filter.php?c=${encodeURIComponent(category)}`);
  return data.meals ?? [];
}

// Busca de receitas pelo nome
export async function searchMeals(term) {
  const data = await request(`/search.php?s=${encodeURIComponent(term)}`);
  return data.meals ?? [];
}

// Detalhes completos de uma receita
export async function getMealById(id) {
  const data = await request(`/lookup.php?i=${encodeURIComponent(id)}`);
  return data.meals ? data.meals[0] : null;
}

// A API devolve strIngredient1..20 e strMeasure1..20; aqui viram uma lista
export function extractIngredients(meal) {
  const list = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (name && name.trim()) {
      list.push({ name: name.trim(), measure: (measure || '').trim() });
    }
  }
  return list;
}

// Tradução dos nomes das categorias para exibição
export const CATEGORY_LABELS = {
  Beef: 'Carne bovina',
  Breakfast: 'Café da manhã',
  Chicken: 'Frango',
  Dessert: 'Sobremesas',
  Goat: 'Cabrito',
  Lamb: 'Cordeiro',
  Miscellaneous: 'Diversos',
  Pasta: 'Massas',
  Pork: 'Porco',
  Seafood: 'Frutos do mar',
  Side: 'Acompanhamentos',
  Starter: 'Entradas',
  Vegan: 'Vegano',
  Vegetarian: 'Vegetariano',
};

export const categoryLabel = (name) => CATEGORY_LABELS[name] ?? name;
