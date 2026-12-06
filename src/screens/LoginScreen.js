// Tela de Login (Firebase Authentication com e-mail e senha)
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Input from '../components/Input';
import Button from '../components/Button';
import { login, resetPassword, translateAuthError } from '../services/authService';
import { colors } from '../theme';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null); // { type: 'error' | 'info', text }

  const handleLogin = async () => {
    if (!email || !password) {
      setMessage({ type: 'error', text: 'Preencha e-mail e senha.' });
      return;
    }
    setMessage(null);
    setLoading(true);
    try {
      await login(email, password);
      // Não precisa navegar: o AppNavigator troca para o Drawer quando o usuário loga
    } catch (e) {
      setMessage({ type: 'error', text: translateAuthError(e) });
      setLoading(false);
    }
  };

  const handleReset = async () => {
    if (!email) {
      setMessage({ type: 'error', text: 'Digite seu e-mail para recuperar a senha.' });
      return;
    }
    try {
      await resetPassword(email);
      setMessage({ type: 'info', text: 'Enviamos um link de recuperação para seu e-mail.' });
    } catch (e) {
      setMessage({ type: 'error', text: translateAuthError(e) });
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.logo}>
          <Ionicons name="restaurant" size={44} color={colors.white} />
        </View>
        <Text style={styles.title}>Receitas do Mundo</Text>
        <Text style={styles.subtitle}>Entre para ver e salvar suas receitas favoritas</Text>

        <Input
          icon="mail-outline"
          placeholder="E-mail"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          value={email}
          onChangeText={setEmail}
        />
        <Input
          icon="lock-closed-outline"
          placeholder="Senha"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {message && (
          <Text style={[styles.message, message.type === 'info' && { color: 'green' }]}>
            {message.text}
          </Text>
        )}

        <Button title="Entrar" onPress={handleLogin} loading={loading} />

        <Pressable onPress={handleReset} style={styles.linkBox}>
          <Text style={styles.link}>Esqueci minha senha</Text>
        </Pressable>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Ainda não tem conta?</Text>
          <Pressable onPress={() => navigation.navigate('Registro')}>
            <Text style={styles.linkBold}> Cadastre-se</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: colors.background,
  },
  logo: {
    alignSelf: 'center',
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: { fontSize: 28, fontWeight: '800', textAlign: 'center', color: colors.text },
  subtitle: { textAlign: 'center', color: colors.muted, marginTop: 6, marginBottom: 28 },
  message: { color: colors.danger, marginBottom: 10, textAlign: 'center' },
  linkBox: { alignItems: 'center', marginTop: 16 },
  link: { color: colors.primary },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  footerText: { color: colors.muted },
  linkBold: { color: colors.primary, fontWeight: '700' },
});
