# 🌐 MEU AGITO - Monorepo

**Rede Social + Marketplace Multi-Vertical**

[![Status](https://img.shields.io/badge/Status-Em%20Desenvolvimento-yellow)](https://github.com)
[![React](https://img.shields.io/badge/React-18.2.0-blue)](https://reactjs.org/)
[![Flutter](https://img.shields.io/badge/Flutter-3.0+-blue)](https://flutter.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-blue)](https://www.typescriptlang.org/)

**Domínios:**
- 🌐 **meuagito.com** - App de usuários (Flutter Web + Mobile)
- 💼 **portaldoparceiromeuagito.com** - Portal administrativo (React)

---

## 📋 Sobre o Projeto

**MEU AGITO** é uma super-app que combina rede social com marketplace multi-vertical, conectando usuários e parceiros (restaurantes, eventos, hotéis, lojas, serviços) em uma única plataforma.

Este repositório contém:
- 🌐 **App Web** - Portal React para parceiros
- 📱 **App Flutter** - Aplicativo mobile para usuários
- 🔌 **Backend Supabase** - Compartilhado entre ambos

---

## 🚀 Quick Start

### App Web (Portal para Parceiros)

```bash
cd apps/app-web
npm install
npm run dev
# Abre em http://localhost:5173
```

### App Flutter (Mobile para Usuários)

```bash
cd apps/app-flutter
flutter pub get
flutter run
```

### Backend Supabase

```bash
# Na raiz do projeto
.\setup-supabase.ps1
```

---

## 📁 Estrutura do Repositório

```
app01/
├── apps/
│   ├── app-web/              # 🌐 Portal Web (React + Vite + Supabase)
│   │   ├── src/              # Código React
│   │   ├── public/           # Assets estáticos
│   │   ├── package.json      # Dependências
│   │   └── README.md         # Documentação específica
│   │
│   └── app-flutter/          # 📱 App Mobile (Flutter + Supabase)
│       ├── lib/              # Código Flutter
│       ├── assets/           # Imagens, ícones, fontes
│       ├── pubspec.yaml      # Dependências
│       └── README.md         # Documentação específica
│
├── supabase/                 # 🔌 Backend compartilhado
│   ├── migrations/           # Schema SQL
│   └── functions/            # Edge Functions
│
├── shared/                   # 🔗 Código compartilhado
│   ├── types/                # Tipos TypeScript
│   └── utils/                # Utilitários
│
├── docs/                     # 📚 Documentação técnica
│   ├── APP_DOCUMENTATION.md  # Documentação completa
│   ├── GAP_ANALYSIS.md       # Roadmap
│   └── ARCHITECTURE/         # Arquitetura
│
├── README.md                 # Este arquivo
├── STRUCTURE.md              # Detalhes da estrutura
└── README.SUPABASE.md        # Setup Supabase
```

---

## ✨ Features Principais

- 🍔 **Delivery** - Restaurantes e delivery de comida
- 🎉 **Eventos** - Descubra e participe dos melhores agitos
- ✈️ **Viagens** - Hotéis e experiências incríveis
- 🛍️ **Shopping** - Marketplace de produtos
- 🔧 **Serviços** - Salões, academias, e muito mais
- 👥 **Social** - Feed, posts, reviews, conexões
- 💼 **B2B** - Marketplace entre parceiros

---

## 🏗️ Tech Stack

### App Web
- React 18 + TypeScript
- Vite 5 (build)
- Tailwind CSS (styling)
- Supabase (backend)
- React Router DOM (routing)

### App Flutter
- Flutter 3.0+
- Supabase Flutter
- Firebase Cloud Messaging
- Provider (state management)
- Go Router (navigation)

### Backend
- Supabase (PostgreSQL + Auth + Storage)
- Edge Functions (Deno)
- Row Level Security (RLS)

---

## 🌐 Deploy

### App Web
- **Netlify**: Build: `npm run build`, Publish: `dist`
- **Vercel**: Framework: `Vite`, Root: `apps/app-web`
- **Firebase**: `npm run build && firebase deploy`

### App Flutter
- **Android**: `flutter build apk --release`
- **iOS**: `flutter build ipa --release`

---

## 📚 Documentação

- 📖 [Documentação Completa](docs/APP_DOCUMENTATION.md)
- 🎯 [Roadmap](docs/GAP_ANALYSIS.md)
- 🏗️ [Estrutura Detalhada](STRUCTURE.md)
- 🔌 [Setup Supabase](README.SUPABASE.md)
- 🌐 [App Web](apps/app-web/README.md)
- 📱 [App Flutter](apps/app-flutter/README.md)

---

## 🔐 Variáveis de Ambiente

### App Web (.env.local)
```env
VITE_SUPABASE_URL=https://seu-project.supabase.co
VITE_SUPABASE_ANON_KEY=sua_chave_publica
```

### App Flutter (.env)
```env
SUPABASE_URL=https://seu-project.supabase.co
SUPABASE_ANON_KEY=sua_chave_publica
```

⚠️ **IMPORTANTE**: Nunca commite arquivos `.env.local` ou `.env` com credenciais reais!

---

## 📊 Status do Projeto

**Versão:** 2.1.0  
**Última Atualização:** 30/11/2025  
**Status:** Em Desenvolvimento Ativo

---

## 🤝 Contribuindo

Este é um projeto privado em desenvolvimento. Para contribuir, consulte a documentação em `/docs`.

---

**MEU AGITO - Seu Agito, Suas Escolhas** ❤️  
*Desenvolvido com React + Flutter + Supabase*