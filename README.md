# Barbearia João — App Mobile

App de agendamento de serviços de barbearia desenvolvido em React Native com Expo.

## Pré-requisitos

- Node.js 18+
- npm ou yarn
- Expo CLI: `npm install -g expo-cli`
- Expo Go instalado no celular (iOS ou Android)

## Instalação

```bash
# Clone o projeto
cd BarbeariaJoao

# Instale as dependências
npm install

# Inicie o projeto
npm start
```

Escaneie o QR code com o Expo Go para rodar no celular.

---

## Estrutura de pastas

```
BarbeariaJoao/
├── App.tsx                    # Entry point
├── app.json                   # Configuração Expo
├── package.json
├── tsconfig.json
├── babel.config.js
│
├── assets/
│   ├── fonts/
│   ├── images/
│   └── icons/
│
└── src/
    ├── theme/
    │   └── index.ts           # Cores, espaçamentos, tipografia
    │
    ├── navigation/
    │   └── index.tsx          # Stack + Tabs + Drawer
    │
    ├── store/
    │   └── authStore.ts       # Estado global de autenticação (Zustand)
    │
    ├── screens/
    │   ├── auth/
    │   │   ├── LoginScreen.tsx       # Tela de login por telefone
    │   │   └── VerifyCodeScreen.tsx  # Verificação OTP
    │   └── app/
    │       ├── HomeScreen.tsx        # Home completa
    │       ├── ServicosScreen.tsx    # Lista de serviços
    │       ├── AgendamentoScreen.tsx # Fluxo de agendamento
    │       ├── PerfilScreen.tsx      # Perfil do usuário
    │       ├── QuemSomosScreen.tsx   # Sobre a barbearia
    │       ├── ValoresScreen.tsx     # Tabela de preços
    │       └── AvaliacoesScreen.tsx  # Reviews
    │
    ├── components/
    │   ├── common/
    │   │   └── CustomDrawer.tsx      # Menu hambúrguer lateral
    │   └── home/                     # Componentes da home
    │
    ├── hooks/                        # Custom hooks
    ├── services/                     # Chamadas de API
    └── utils/                        # Funções utilitárias
```

---

## Tecnologias

| Lib | Uso |
|-----|-----|
| Expo ~52 | Base do projeto |
| React Navigation 6 | Stack + Tabs + Drawer |
| Zustand | Estado global |
| AsyncStorage | Persistência local (token/sessão) |
| @expo/vector-icons | Ícones Ionicons |
| react-native-calendars | Calendário de agendamento |
| react-native-reanimated | Animações |

---

## Fluxo de autenticação

```
Login (telefone) → VerifyCode (OTP) → Home
```

- Código de teste: **123456**
- Sessão é persistida via AsyncStorage
- Ao reabrir o app, o usuário já entra logado (hydrate no App.tsx)

---

## Próximas telas a implementar

- [ ] ServicosScreen — lista + detalhe do serviço
- [ ] AgendamentoScreen — calendário + seleção de barbeiro + confirmação
- [ ] PerfilScreen — dados do usuário + histórico de agendamentos
- [ ] QuemSomosScreen — história, equipe, fotos
- [ ] ValoresScreen — tabela de preços completa
- [ ] AvaliacoesScreen — lista de reviews + formulário

---

## Design System

Todas as cores, espaçamentos e tipografia centralizados em `src/theme/index.ts`.

Cor principal: `#c9973a` (dourado)  
Background: `#0d0d0d` (preto)
