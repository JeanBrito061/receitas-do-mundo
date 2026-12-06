// Tela de Registro: cria a conta no Firebase Auth e o perfil no Firestore
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text } from 'react-native';
import Input from '../components/Input';
import Button from '../components/Button';
import { register, translateAuthError } from '../services/authService';
import { useAuth } from '../hooks/useAuth';
import { colors } from '../theme';

export default function RegisterScreen({ navigation }) {
  const { setDisplayName } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleRegister = async () => {
    if (!name.trim() || !email || !password) {
      setError('Preencha todos os campos.');
      return;
    }
    if (password !== confirmPassword) {
      setError('As senhas não coincidem.');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await register(name.trim(), email, password);
      setDisplayName(name.trim());
    } catch (e) {
      setError(translateAuthError(e));
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Criar conta</Text>
        <Text style={styles.subtitle}>Seus favoritos ficam salvos na nuvem</Text>

        <Input icon="person-outline" placeholder="Nome" value={name} onChangeText={setName} />
        <Input
          icon="mail-outline"
          placeholder="E-mail"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <Input
          icon="lock-closed-outline"
          placeholder="Senha (mínimo 6 caracteres)"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        <Input
          icon="lock-closed-outline"
          placeholder="Confirmar senha"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        {error && <Text style={styles.error}>{error}</Text>}

        <Button title="Cadastrar" onPress={handleRegister} loading={loading} />
        <Button
          title="Já tenho conta"
          variant="outline"
          onPress={() => navigation.goBack()}
          style={{ marginTop: 12 }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 24, backgroundColor: colors.background },
  title: { fontSize: 26, fontWeight: '800', color: colors.text },
  subtitle: { color: colors.muted, marginTop: 4, marginBottom: 24 },
  error: { color: colors.danger, marginBottom: 10, textAlign: 'center' },
});
