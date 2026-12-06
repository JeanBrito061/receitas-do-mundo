# Receitas do Mundo

Aplicativo mobile em **React Native (Expo)** para explorar receitas do mundo todo, ver ingredientes e modo de preparo e salvar favoritas na nuvem.

Trabalho da disciplina **Desenvolvimento Mobile** — Análise e Desenvolvimento de Sistemas (CEUB).

**Autor:** Jean de Almeida Brito 

## Telas

| Login | Dashboard | Detalhes | Informações |
|---|---|---|---|
| ![](prints/login.jpg) | ![](prints/dashboard.jpg) | ![](prints/detalhes.jpg) | ![](prints/informacoes.jpg) |

| Drawer | Favoritos | Perfil |
|---|---|---|
| ![](prints/drawer.jpg) | ![](prints/favoritos.jpg) | ![](prints/perfil.jpg) |

---

## Relatório

### Objetivo
Desenvolver um app com componentes funcionais e Hooks, navegação Stack + Drawer, consumo de API pública e uso do Firebase (Authentication e Firestore) para persistir os dados do usuário.

### Funcionalidades
- **Cadastro e login** com e-mail e senha (Firebase Authentication), recuperação de senha e sessão mantida ao reabrir o app.
- **Dashboard** com receitas da API [TheMealDB](https://www.themealdb.com/api.php), **filtro por categoria**, **busca por nome** e atualização ao puxar a lista para baixo.
- **Detalhes da receita**: foto, categoria, origem, ingredientes, modo de preparo e link do vídeo.
- **Favoritos** salvos no Firestore e sincronizados em tempo real (`onSnapshot`).
- **Histórico** das últimas receitas visualizadas, salvo no Firestore.
- **Perfil**: nome e "sobre mim" salvos no Firestore, contagem de favoritos e histórico, botão de sair.
- **Drawer lateral** com ícones: Início, Favoritos, Perfil e Sair.

### Como cada requisito foi atendido

| Requisito | Onde está no código |
|---|---|
| **1. Hooks** — `useState` e `useEffect` | Usados em todas as telas e hooks (ex.: `DashboardScreen`, `ProfileScreen`, `useMeals`) |
| **1. Hooks customizados** | `src/hooks/useAuth.js`, `useMeals.js`, `useMealDetails.js`, `useFavorites.js`, `useHistory.js` |
| **1. Sem classes** | Todo o app usa componentes funcionais |
| **2. React Navigation — Stack** | `src/navigation/AuthStack.js` (Login → Registro) e `src/navigation/AppStack.js` (Drawer → Detalhes) |
| **2. React Navigation — Drawer** | `src/navigation/DrawerNavigator.js` |
| **3. Loading com `useState`** | Componente `src/components/Loading.js` (`ActivityIndicator`), controlado pelos estados `loading` dos hooks; aparece ao verificar a sessão, buscar receitas, abrir detalhes, carregar favoritos e perfil |
| **4. Telas** | Login/Registro (`LoginScreen`, `RegisterScreen`), Dashboard (`DashboardScreen`), Detalhes (`DetailsScreen`), Perfil (`ProfileScreen`) + Favoritos (`FavoritesScreen`) |
| **5. API pública em lista** | `src/services/mealApi.js` + `FlatList` no Dashboard |
| **5. Interação do usuário** | Tocar para ver detalhes, filtrar por categoria, buscar por nome, favoritar |
| **6. Firebase Authentication** | `src/services/authService.js` e `src/hooks/useAuth.js` (`onAuthStateChanged`) |
| **6. Firebase Firestore** | `src/services/firestoreService.js` — perfil, favoritos e histórico |
| **7. Drawer com ícones e nomes** | `DrawerNavigator.js` (ícones Ionicons) e `src/components/CustomDrawerContent.js` (cabeçalho do usuário + item "Sair") |

### Fluxo de navegação

```
NavigationContainer
├── AuthStack (Stack)  ← usuário deslogado
│   ├── Login
│   └── Registro
└── AppStack (Stack)   ← usuário logado
    ├── Main (Drawer)
    │   ├── Início (Dashboard)
    │   ├── Favoritos
    │   ├── Perfil
    │   └── Sair (item customizado)
    └── Detalhes  ← abre por cima do Drawer, com botão de voltar
```

A troca entre os dois fluxos é automática: o hook `useAuth` escuta o Firebase e o `AppNavigator` mostra o `AuthStack` ou o `AppStack` conforme haja usuário logado.

### Estrutura de dados no Firestore

```
users/{uid}                     → { name, email, bio, createdAt, updatedAt }
users/{uid}/favorites/{mealId}  → { idMeal, strMeal, strMealThumb, strCategory, addedAt }
users/{uid}/history/{mealId}    → { idMeal, strMeal, strMealThumb, viewedAt }
```
### Limitações conhecidas
- **Conteúdo das receitas em inglês:** a API pública TheMealDB fornece os dados (nome, ingredientes e modo de preparo) somente em inglês. A interface do app está toda em português, e os nomes das categorias são traduzidos pelo próprio app (`CATEGORY_LABELS` em `src/services/mealApi.js`).
- **Melhoria futura:** integrar um serviço de tradução automática (ex.: Google Cloud Translation ou DeepL) para exibir as receitas em português, guardando as traduções no Firestore para não traduzir a mesma receita duas vezes.

### Tecnologias
- Expo SDK 58 / React Native 0.88 / React 19
- React Navigation 7 (`native-stack` e `drawer`)
- Firebase JS SDK 13 (Auth com persistência via AsyncStorage + Firestore)
- API pública TheMealDB
- `@expo/vector-icons` (Ionicons)

---

## Estrutura de pastas

```
/src
  /components   → Loading, RecipeCard, CategoryFilter, Input, Button, EmptyState, CustomDrawerContent, confirm
  /screens      → Login, Register, Dashboard, Details, Favorites, Profile
  /navigation   → AppNavigator, AuthStack, AppStack, DrawerNavigator
  /services     → mealApi (API), authService (Auth), firestoreService (Firestore)
  /hooks        → useAuth, useMeals, useMealDetails, useFavorites, useHistory
  theme.js      → cores do app
App.js
firebaseConfig.js
firestore.rules
```

---

## Como executar

### Pré-requisitos
- [Node.js](https://nodejs.org/) LTS
- App **Expo Go** no celular (Android ou iOS) ou um emulador

### 1. Clonar e instalar
```bash
git clone https://github.com/JeanBrito061/receitas-do-mundo.git
cd receitas-do-mundo
npm install
```

### 2. Configurar o Firebase
O projeto já vem configurado com o Firebase do autor, então basta rodar o app.
Para usar um Firebase próprio:

1. Acesse o [Console do Firebase](https://console.firebase.google.com/) e crie um projeto.
2. Em **Authentication → Método de login**, ative **E-mail/senha**.
3. Em **Firestore Database**, crie o banco de dados.
4. Em **Firestore → Regras**, cole o conteúdo do arquivo `firestore.rules` e publique.
5. Em **Configurações do projeto → Seus apps**, adicione um app **Web** (`</>`) e copie o objeto `firebaseConfig`.
6. Cole esses valores no arquivo `firebaseConfig.js`, no lugar dos valores atuais.

### 3. Rodar
```bash
npx expo start
```
Escaneie o QR Code com o Expo Go (Android) ou com a câmera (iOS).

Se o celular não conectar (rede diferente ou firewall), use `npx expo start --tunnel`.

---

## Roteiro de teste
1. Crie uma conta na tela de **Cadastro** → o app entra direto no Dashboard.
2. Troque de categoria e faça uma busca (ex.: `pasta`) → aparece o carregamento e depois a lista.
3. Toque em uma receita → tela de **Detalhes**; toque no coração para favoritar.
4. Abra o **Drawer** (ícone ☰ ou arrastando da borda) → **Favoritos** mostra a receita salva.
5. Em **Perfil**, altere o nome e salve; a contagem de favoritos e as receitas vistas aparecem ali.
6. Feche e reabra o app → continua logado e os dados permanecem (estão no Firestore).
7. Use **Sair** no Drawer → volta para o Login.
