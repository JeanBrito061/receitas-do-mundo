// Configuração do Firebase (Authentication + Firestore).
// Substitua os valores abaixo pelos do SEU projeto:
// Console do Firebase > Configurações do projeto > Seus apps > App da Web (</>).
import { Platform } from 'react-native';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeAuth, getAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyAUYFGaKY-jN9hAk4A21urNbNQhHiSK8MI",
  authDomain: "receitas-do-mundo-7df82.firebaseapp.com",
  projectId: "receitas-do-mundo-7df82",
  storageBucket: "receitas-do-mundo-7df82.firebasestorage.app",
  messagingSenderId: "1060509916890",
  appId: "1:1060509916890:web:cf75ad4ffcc87993a9cfe3"
};

// Evita inicializar o app duas vezes durante o hot reload
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// No celular, a sessão fica salva no AsyncStorage (o usuário continua logado ao reabrir o app)
let auth;
if (Platform.OS === 'web') {
  auth = getAuth(app);
} else {
  try {
    auth = initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
  } catch (e) {
    auth = getAuth(app); // já inicializado (hot reload)
  }
}

const db = getFirestore(app);

export { app, auth, db };
