# Monorepo — MEU AGITO

Plataforma de rede social + marketplace multi-vertical com app web e mobile.

## 🎯 Estrutura do Repositório

```
/
├── apps/
│   ├── app-web/               # Portal web para parceiros (React + Vite + Supabase)
│   │   ├── src/               # Código React
│   │   │   ├── components/    # Componentes reutilizáveis
│   │   │   ├── contexts/      # Context API
│   │   │   ├── features/      # Funcionalidades modulares
│   │   │   ├── hooks/         # Custom hooks
│   │   │   ├── lib/           # Supabase, database
│   │   │   ├── pages/         # Páginas/rotas
│   │   │   └── types/         # TypeScript types
│   │   ├── public/            # Assets estáticos
│   │   ├── index.html         # HTML principal
│   │   ├── package.json       # Dependências
│   │   ├── vite.config.ts     # Configuração Vite
│   │   ├── tsconfig.json      # TypeScript config
│   │   ├── tailwind.config.js # Tailwind CSS
│   │   ├── .env.example       # Template variáveis
│   │   ├── .env.local         # Credenciais (NÃO commitá)
│   │   └── README.md          # Documentação web
│   │
│   └── app-flutter/           # App mobile para usuários (Flutter + Supabase)
│       ├── lib/               # Código Flutter
│       │   ├── main.dart      # Entrada do app
│       │   ├── screens/       # Telas (a desenvolver)
│       │   ├── widgets/       # Componentes (a desenvolver)
│       │   ├── models/        # Dados (a desenvolver)
│       │   ├── services/      # API calls (a desenvolver)
│       │   └── providers/     # State management (a desenvolver)
│       ├── assets/            # Imagens, ícones, fontes
│       ├── test/              # Testes
│       ├── pubspec.yaml       # Dependências Flutter
│       ├── .env.example       # Template variáveis
│       └── README.md          # Documentação Flutter
│
├── shared/                    # Código compartilhado entre apps
│   ├── types/                 # Tipos TypeScript / JSON Schema
│   └── utils/                 # Utilitários compartilhados
│
├── supabase/                  # Backend compartilhado
│   ├── migrations/            # SQL migrations (schema + RLS)
│   └── functions/             # Edge Functions (Deno)
│
├── docs/                      # Documentação técnica
│   ├── APP_DOCUMENTATION.md   # Documentação completa
│   ├── GAP_ANALYSIS.md        # Roadmap
│   ├── IMPLEMENTATION_PLAN.md # Plano de implementação
│   └── ARCHITECTURE/          # Arquitetura detalhada
│
├── .env.example               # Template de variáveis (commitá)
├── .env.local                 # Credenciais locais (NÃO commitá)
├── README.md                  # Este arquivo
├── README.SUPABASE.md         # Setup Supabase
└── setup-supabase.ps1         # Script de setup
```

## 🏗️ Componentes

### App Web (`apps/app-web`)
Portal React para parceiros gerenciarem estabelecimentos, planos, serviços e análises.

**Tecnologias:**
- React 18 + TypeScript
- Vite (build)
- Tailwind CSS
- Supabase (backend)
- Context API (state)

**Comandos:**
```bash
cd apps/app-web
npm install
npm run dev      # Desenvolvimento
npm run build    # Produção
```

### App Flutter (`apps/app-flutter`)
App móvel (iOS/Android) para usuários finais: busca, social, reservas.

**Tecnologias:**
- Flutter 3.0+
- Supabase Flutter
- Firebase Cloud Messaging
- Provider (state)
- Go Router (navigation)

**Comandos:**
```bash
cd apps/app-flutter
flutter pub get
flutter run                    # Desenvolvimento
flutter build apk --release    # Android
flutter build ipa --release    # iOS
```

### Backend (Supabase)
PostgreSQL + Auth + Storage + Edge Functions + RLS Policies

**Setup:**
```bash
.\setup-supabase.ps1
```

## 🚀 Como Começar

### 1. Setup Supabase
```bash
.\setup-supabase.ps1
```

### 2. Configurar variáveis de ambiente

**App Web** (`.env.local`):
```env
VITE_SUPABASE_URL=https://seu-project.supabase.co
VITE_SUPABASE_ANON_KEY=sua_chave_publica
```

**App Flutter** (`.env`):
```env
SUPABASE_URL=https://seu-project.supabase.co
SUPABASE_ANON_KEY=sua_chave_publica
```

### 3. Rodar App Web
```bash
cd apps\app-web
npm install
npm run dev
# Abre em http://localhost:5173
```

### 4. Rodar App Flutter
```bash
cd apps\app-flutter
flutter pub get
flutter run
```

## 🌐 Deploy

### App Web
- **Netlify**: Build: `npm run build`, Publish: `dist`
- **Vercel**: Framework: `Vite`, Root: `apps/app-web`
- **Firebase**: `npm run build && firebase deploy`

### App Flutter
- **Android**: `flutter build apk --release` → Play Store
- **iOS**: `flutter build ipa --release` → App Store

## 📚 Documentação

- [README.md](./README.md) — Visão geral do projeto
- [README.SUPABASE.md](./README.SUPABASE.md) — Setup Supabase
- [docs/APP_DOCUMENTATION.md](./docs/APP_DOCUMENTATION.md) — Documentação completa
- [docs/GAP_ANALYSIS.md](./docs/GAP_ANALYSIS.md) — Roadmap
- [apps/app-web/README.md](./apps/app-web/README.md) — Específico web
- [apps/app-flutter/README.md](./apps/app-flutter/README.md) — Específico Flutter

## 🔐 Segurança

- ⚠️ **NÃO commitá `.env.local`** (já em `.gitignore`)
- ⚠️ **NÃO exponha `SERVICE_ROLE_KEY`** no cliente
- ✅ **Valide RLS** antes de produção
- ✅ **Use HTTPS** em produção

## ✨ Features

- 🍔 Delivery
- 🎉 Eventos
- ✈️ Viagens
- 🛍️ Shopping
- 🔧 Serviços
- 👥 Social
- 💼 B2B Marketplace

---

**Status**: Monorepo ativo (nov/2025)  
**Versão**: 2.1.0
