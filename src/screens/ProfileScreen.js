// Tela de Perfil: dados do usuário salvos no Firestore, estatísticas e histórico
import { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { updateProfile } from 'firebase/auth';
import Input from '../components/Input';
import Button from '../components/Button';
import Loading from '../components/Loading';
import confirm from '../components/confirm';
import { useAuth } from '../hooks/useAuth';
import useFavorites from '../hooks/useFavorites';
import useHistory from '../hooks/useHistory';
import { getUserProfile, updateUserProfile } from '../services/firestoreService';
import { logout } from '../services/authService';
import { colors } from '../theme';

export default function ProfileScreen({ navigation }) {
  const { user, setDisplayName } = useAuth();
  const { favorites } = useFavorites();
  const { history } = useHistory(5);

  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  // Carrega o perfil do Firestore ao abrir a tela
  useEffect(() => {
    let active = true;
    getUserProfile(user.uid)
      .then((profile) => {
        if (!active) return;
        setName(profile?.name ?? user.displayName ?? '');
        setBio(profile?.bio ?? '');
      })
      .catch(() => active && setFeedback('Não foi possível carregar o perfil.'))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [user]);

  const handleSave = async () => {
    if (!name.trim()) {
      setFeedback('O nome não pode ficar vazio.');
      return;
    }
    setSaving(true);
    setFeedback(null);
    try {
      await updateUserProfile(user.uid, { name: name.trim(), bio: bio.trim(), email: user.email });
      await updateProfile(user, { displayName: name.trim() });
      setDisplayName(name.trim());
      setFeedback('Perfil atualizado!');
    } catch (e) {
      setFeedback('Erro ao salvar. Verifique sua conexão.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading message="Carregando perfil..." />;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16, paddingBottom: 32 }}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{(name || '?').charAt(0).toUpperCase()}</Text>
      </View>
      <Text style={styles.email}>{user.email}</Text>

      <View style={styles.stats}>
        <Stat value={favorites.length} label="Favoritos" />
        <Stat value={history.length} label="Vistas recentes" />
      </View>

      <Text style={styles.label}>Nome</Text>
      <Input icon="person-outline" value={name} onChangeText={setName} placeholder="Seu nome" />
      <Text style={styles.label}>Sobre mim</Text>
      <Input
        icon="chatbubble-ellipses-outline"
        value={bio}
        onChangeText={setBio}
        placeholder="Ex: amo massas e doces"
        multiline
      />
      {feedback && <Text style={styles.feedback}>{feedback}</Text>}
      <Button title="Salvar alterações" onPress={handleSave} loading={saving} />

      <Text style={styles.section}>Vistas recentemente</Text>
      {history.length === 0 ? (
        <Text style={styles.muted}>Nenhuma receita visualizada ainda.</Text>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {history.map((item) => (
            <Pressable
              key={item.idMeal}
              style={styles.historyItem}
              onPress={() => navigation.navigate('Detalhes', { id: item.idMeal, title: item.strMeal })}
            >
              <Image source={{ uri: item.strMealThumb }} style={styles.historyImage} />
              <Text numberOfLines={2} style={styles.historyText}>
                {item.strMeal}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      )}

      <Button
        title="Sair da conta"
        variant="outline"
        style={{ marginTop: 28 }}
        onPress={() => confirm('Sair', 'Deseja realmente sair da sua conta?', 'Sair', () => logout())}
      />
    </ScrollView>
  );
}

function Stat({ value, label }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  avatar: {
    alignSelf: 'center',
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  avatarText: { color: colors.white, fontSize: 38, fontWeight: '800' },
  email: { textAlign: 'center', color: colors.muted, marginTop: 8 },
  stats: { flexDirection: 'row', marginVertical: 20 },
  stat: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  statValue: { fontSize: 24, fontWeight: '800', color: colors.primary },
  statLabel: { color: colors.muted, marginTop: 2 },
  label: { fontWeight: '600', color: colors.text, marginBottom: 6 },
  feedback: { textAlign: 'center', color: colors.primaryDark, marginBottom: 8 },
  section: { fontSize: 18, fontWeight: '700', color: colors.text, marginTop: 24, marginBottom: 10 },
  muted: { color: colors.muted },
  historyItem: { width: 110, marginRight: 10 },
  historyImage: { width: 110, height: 90, borderRadius: 10, backgroundColor: colors.border },
  historyText: { fontSize: 13, marginTop: 4, color: colors.text },
});
