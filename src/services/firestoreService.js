// Leitura e gravação de dados do usuário no Firebase Firestore
//
// Estrutura no banco:
//   users/{uid}                        -> perfil (nome, e-mail, bio, datas)
//   users/{uid}/favorites/{mealId}     -> receitas favoritas
//   users/{uid}/history/{mealId}       -> receitas visualizadas recentemente
import {
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  collection,
  onSnapshot,
  query,
  orderBy,
  limit,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../../firebaseConfig';

// ---------- Perfil ----------
export function createUserProfile(uid, data) {
  return setDoc(
    doc(db, 'users', uid),
    { ...data, bio: '', createdAt: serverTimestamp() },
    { merge: true }
  );
}

export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? snap.data() : null;
}

export function updateUserProfile(uid, data) {
  return setDoc(
    doc(db, 'users', uid),
    { ...data, updatedAt: serverTimestamp() },
    { merge: true }
  );
}

// ---------- Favoritos ----------
export function addFavorite(uid, meal) {
  return setDoc(doc(db, 'users', uid, 'favorites', meal.idMeal), {
    idMeal: meal.idMeal,
    strMeal: meal.strMeal,
    strMealThumb: meal.strMealThumb,
    strCategory: meal.strCategory ?? '',
    addedAt: serverTimestamp(),
  });
}

export function removeFavorite(uid, mealId) {
  return deleteDoc(doc(db, 'users', uid, 'favorites', mealId));
}

// Escuta os favoritos em tempo real. Retorna a função para cancelar a escuta.
export function listenFavorites(uid, onData, onError) {
  const q = query(collection(db, 'users', uid, 'favorites'), orderBy('addedAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => onData(snapshot.docs.map((d) => d.data())),
    onError
  );
}

// ---------- Histórico ----------
export function addToHistory(uid, meal) {
  return setDoc(doc(db, 'users', uid, 'history', meal.idMeal), {
    idMeal: meal.idMeal,
    strMeal: meal.strMeal,
    strMealThumb: meal.strMealThumb,
    viewedAt: serverTimestamp(),
  });
}

export function listenHistory(uid, onData, onError, max = 10) {
  const q = query(
    collection(db, 'users', uid, 'history'),
    orderBy('viewedAt', 'desc'),
    limit(max)
  );
  return onSnapshot(
    q,
    (snapshot) => onData(snapshot.docs.map((d) => d.data())),
    onError
  );
}
