# 🌐 MEU AGITO v2.1.0

**Seu Agito, Suas Escolhas - Rede Social + Marketplace Multi-Vertical**

[![Status](https://img.shields.io/badge/Status-Em%20Desenvolvimento-yellow)](https://github.com)
[![React](https://img.shields.io/badge/React-18.2.0-blue)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.1.4-purple)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-blue)](https://www.typescriptlang.org/)

---

## 📋 Sobre o Projeto

**MEU AGITO** é uma super-app que combina rede social com marketplace multi-vertical, conectando usuários e parceiros (restaurantes, eventos, hotéis, lojas, serviços) em uma única plataforma.

**Slogan:** *"Descubra eventos, viagens, delivery e muito mais. Conecte-se, curta e aproveite seu agito!"*

### ✨ Features Principais

- 🍔 **Delivery** - Restaurantes e delivery de comida
- 🎉 **Eventos** - Descubra e participe dos melhores agitos
- ✈️ **Viagens** - Hotéis e experiências incríveis
- 🛍️ **Shopping** - Marketplace de produtos
- 🔧 **Serviços** - Salões, academias, e muito mais
- 👥 **Social** - Feed, posts, reviews, conexões
- 💼 **B2B** - Marketplace entre parceiros (em desenvolvimento)

---

## 🚀 Quick Start

### Pré-requisitos

- Node.js 18+ 
- npm ou pnpm

### Instalação

```bash
# Clonar repositório
git clone <repo-url>

# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build
```

O app estará rodando em: **http://localhost:5173**

---

## 📂 Estrutura do Projeto

```
meu-agito/
├── src/
│   ├── features/          # Feature-Sliced Architecture
│   │   ├── user/          # Features do usuário final
│   │   ├── partner/       # Features do parceiro
│   │   └── shared/        # Compartilhado
│   ├── components/        # Componentes reutilizáveis
│   ├── contexts/          # Context API (estado global)
│   ├── hooks/             # Custom hooks
│   ├── lib/               # Bibliotecas e utils
│   └── types/             # TypeScript types
├── docs/                  # 📚 Documentação completa
└── clones/                # Projetos de referência
```

---

## 📚 Documentação

- 📖 [**Documentação Completa**](docs/APP_DOCUMENTATION.md) - Arquitetura, APIs, componentes
- 🎯 [**Roadmap (GAP Analysis)**](docs/GAP_ANALYSIS.md) - Plano de implementação
- 📁 [**Estrutura Detalhada**](docs/Estrutura_do_projeto.md) - Todos os arquivos e pastas

---

## 🏗️ Arquitetura

### Tech Stack

- **Frontend:** React 18 + TypeScript
- **Build:** Vite 5
- **Roteamento:** React Router DOM 6
- **Estilo:** Tailwind CSS
- **Animações:** Framer Motion
- **Ícones:** Lucide React
- **Maps:** React Leaflet
- **Gráficos:** Recharts
- **Backend:** Supabase (planejado)

### Padrões de Arquitetura

- ✅ **Feature-Sliced Design** - Código organizado por domínio
- ✅ **Separation of Concerns** - User vs Partner isolados
- ✅ **Context API** - Gerenciamento de estado global
- ✅ **Custom Hooks** - Lógica reutilizável
- ✅ **TypeScript** - Type safety completo

---

## 🎯 Roadmap

### ✅ Concluído (v2.1.0)
- Refatoração Feature-Sliced
- Galeria de imagens
- Sistema de avaliações
- Filtros avançados
- Modal de reserva
- Branding atualizado (MEU AGITO)

### ⏳ Em Desenvolvimento
- **#5 - B2B Marketplace** (próximo)
- Sidebar social
- Carrosséis dinâmicos
- Universal Search (bonus)
- Stories no feed (bonus)

### 📅 Futuro
- Flutter (apps nativos iOS/Android)
- Backend Supabase completo
- Portal do Parceiro (web)

Ver [**roadmap completo**](docs/GAP_ANALYSIS.md) para detalhes.

---

## 🔐 Autenticação

Atualmente usando dados **MOCK**. Sistema de roles:
- **user** - Usuário final (acesso a features/user)
- **partner** - Parceiro (acesso a features/partner)

Rotas `/partner/*` são protegidas por `useRoleGuard`.

---

## 🤝 Contribuindo

Este é um projeto privado em desenvolvimento. Documentação completa disponível em `/docs`.

---

## 📝 Scripts Disponíveis

```bash
npm run dev      # Desenvolvimento (Vite dev server)
npm run build    # Build de produção
npm run preview  # Preview do build
```

---

## 📊 Status do Projeto

**Progresso Atual:** 36% (4/11 features implementadas)  
**Última Atualização:** 26/11/2025  
**Versão:** 2.1.0

---

## 📧 Contato

Para mais informações, consulte a [documentação completa](docs/APP_DOCUMENTATION.md).

---

**MEU AGITO - Seu Agito, Suas Escolhas** ❤️  
*Desenvolvido com React + Vite + TypeScript*