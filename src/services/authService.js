// Funções de autenticação com Firebase Authentication (e-mail e senha)
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { auth } from '../../firebaseConfig';
import { createUserProfile } from './firestoreService';

export async function register(name, email, password) {
  const { user } = await createUserWithEmailAndPassword(auth, email.trim(), password);
  await updateProfile(user, { displayName: name });
  // Cria o documento do perfil no Firestore
  await createUserProfile(user.uid, { name, email: user.email });
  return user;
}

export async function login(email, password) {
  const { user } = await signInWithEmailAndPassword(auth, email.trim(), password);
  return user;
}

export function logout() {
  return signOut(auth);
}

export function resetPassword(email) {
  return sendPasswordResetEmail(auth, email.trim());
}

// Converte os códigos de erro do Firebase em mensagens em português
export function translateAuthError(error) {
  const messages = {
    'auth/invalid-email': 'E-mail inválido.',
    'auth/missing-password': 'Informe a senha.',
    'auth/weak-password': 'A senha precisa ter pelo menos 6 caracteres.',
    'auth/email-already-in-use': 'Este e-mail já está cadastrado.',
    'auth/invalid-credential': 'E-mail ou senha incorretos.',
    'auth/user-not-found': 'Usuário não encontrado.',
    'auth/wrong-password': 'Senha incorreta.',
    'auth/too-many-requests': 'Muitas tentativas. Tente novamente mais tarde.',
    'auth/network-request-failed': 'Sem conexão com a internet.',
  };
  return messages[error?.code] ?? 'Ocorreu um erro. Tente novamente.';
}
