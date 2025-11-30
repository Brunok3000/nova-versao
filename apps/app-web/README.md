# App Web - Portal do Parceiro

Portal administrativo para parceiros gerenciarem seus estabelecimentos - React + Vite + Supabase

## 📋 Sobre

Este é o **portal web administrativo** do MEU AGITO, exclusivo para parceiros (restaurantes, eventos, hotéis, lojas, serviços) gerenciarem seus negócios.

### Funcionalidades

- 📊 **Dashboard**: Visão geral de métricas e desempenho
- 🍽️ **Cardápio/Produtos**: Gerenciar itens, preços, disponibilidade
- 📦 **Pedidos**: Receber e processar pedidos em tempo real
- ⭐ **Avaliações**: Gerenciar reviews de clientes
- 💰 **Financeiro**: Acompanhar vendas, pagamentos, comissões
- 📢 **Marketing**: Criar promoções, cupons, campanhas
- 📅 **Agenda**: Gerenciar disponibilidade e horários
- 📈 **Relatórios**: Análises detalhadas de vendas e desempenho
- 💬 **Chat**: Comunicação com clientes
- ⚙️ **Perfil**: Configurar informações do estabelecimento

## 🚀 Como Usar

### Pré-requisitos

- Node.js 18+
- npm ou pnpm

### Instalação

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build
```

O portal estará disponível em: **http://localhost:5173**

## 🏗️ Tech Stack

- **Framework**: React 18
- **Build**: Vite 5
- **Linguagem**: TypeScript
- **Estilo**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Roteamento**: React Router DOM 6
- **State**: Context API
- **Animações**: Framer Motion
- **Ícones**: Lucide React
- **Gráficos**: Recharts

## 📁 Estrutura do Projeto

```
app-web/
├── src/
│   ├── features/
│   │   ├── partner/           # Features do parceiro
│   │   │   ├── portal/        # Dashboard
│   │   │   ├── menu/          # Gerenciar cardápio
│   │   │   ├── orders/        # Pedidos
│   │   │   ├── reviews/       # Avaliações
│   │   │   ├── finance/       # Financeiro
│   │   │   ├── marketing/     # Marketing
│   │   │   ├── schedule/      # Agenda
│   │   │   ├── reports/       # Relatórios
│   │   │   ├── profile/       # Perfil
│   │   │   └── chat/          # Chat
│   │   └── shared/            # Componentes compartilhados
│   │
│   ├── components/            # Componentes reutilizáveis
│   │   ├── layout/           # Layouts
│   │   ├── common/           # Botões, inputs, etc.
│   │   ├── modals/           # Modais
│   │   └── ui/               # UI básica
│   │
│   ├── contexts/             # State management
│   │   ├── AppContext.tsx
│   │   ├── PartnerContext.tsx
│   │   ├── ReviewsContext.tsx
│   │   ├── ToastContext.tsx
│   │   └── DatabaseContext.tsx
│   │
│   ├── lib/                  # Utilitários
│   │   └── supabase/        # Integração Supabase
│   │
│   ├── types/                # TypeScript types
│   ├── App.tsx               # App principal
│   └── main.tsx              # Entry point
│
├── public/                   # Assets estáticos
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 🔐 Autenticação

O portal usa Supabase Auth com proteção de rotas por role:

- Apenas usuários com role `partner` podem acessar
- Redirecionamento automático se não autorizado
- Sessão persistente

## 🔧 Configuração

### Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz:

```env
VITE_SUPABASE_URL=https://seu-project.supabase.co
VITE_SUPABASE_ANON_KEY=sua_chave_publica
```

**⚠️ Importante**: Nunca commite `.env.local` com credenciais reais!

## 📦 Scripts Disponíveis

```bash
npm run dev      # Desenvolvimento (Vite dev server)
npm run build    # Build de produção
npm run preview  # Preview do build
npm run lint     # Lint do código
```

## 🌐 Deploy

### Netlify

```bash
# Build command
npm run build

# Publish directory
dist
```

### Vercel

```bash
# Framework preset
Vite

# Root directory
apps/app-web
```

### Firebase Hosting

```bash
npm run build
firebase deploy
```

## 🎨 Personalização

### Cores e Tema

Edite `tailwind.config.js` para customizar:
- Cores primárias/secundárias
- Fontes
- Breakpoints
- Espaçamentos

### Componentes

Todos os componentes estão em `src/components/` e podem ser reutilizados.

## 📊 Features Principais

### Dashboard (Portal)
- Métricas em tempo real
- Gráficos de vendas
- Pedidos recentes
- Avaliações recentes

### Gerenciamento de Cardápio
- CRUD de itens
- Upload de imagens
- Categorias
- Disponibilidade

### Pedidos
- Lista de pedidos em tempo real
- Atualizar status
- Notificações
- Histórico

### Financeiro
- Vendas por período
- Comissões
- Pagamentos pendentes
- Relatórios financeiros

### Marketing
- Criar promoções
- Cupons de desconto
- Precificação inteligente
- Campanhas

## 🔗 Integração com App Mobile

O app mobile (Flutter) é usado pelos **usuários finais** para:
- Ver estabelecimentos
- Fazer pedidos
- Comprar ingressos
- Fazer reservas

Este portal web é usado pelos **parceiros** para:
- Gerenciar estabelecimentos
- Processar pedidos
- Configurar produtos/serviços
- Analisar desempenho

Ambos compartilham o mesmo backend (Supabase).

## 🧪 Testes

```bash
# Rodar testes (quando implementados)
npm run test
```

## 📝 Convenções de Código

- **Componentes**: PascalCase (`PartnerPortal.tsx`)
- **Arquivos**: PascalCase para componentes, camelCase para utils
- **Pastas**: kebab-case ou camelCase
- **Imports**: Organizados (React, libs, local)

## 🤝 Contribuindo

1. Crie uma branch para sua feature
2. Faça commit das mudanças
3. Abra um Pull Request
4. Aguarde review

## 📧 Suporte

Para dúvidas sobre o portal, consulte:
- Documentação do projeto principal
- README.md na raiz do repositório
- Documentação Supabase

---

**MEU AGITO - Portal do Parceiro** 💼  
*Desenvolvido com React + Vite + Supabase*
