# App Flutter - MEU AGITO

App mobile para usuários finais - Rede Social + Marketplace Multi-Vertical

## 📱 Sobre

Este é o aplicativo mobile do **MEU AGITO** desenvolvido em Flutter. Aqui os usuários podem:

- 👥 **Rede Social**: Feed, posts, seguir amigos, perfis
- 🍔 **Delivery**: Pedir comida de restaurantes
- 🎉 **Eventos**: Descobrir e comprar ingressos
- ✈️ **Viagens**: Reservar hotéis e experiências
- 🛍️ **Shopping**: Comprar produtos
- 🔧 **Serviços**: Agendar salão, academia, etc.

## 📁 Estrutura do Projeto

```
app-flutter/
├── reference/
│   └── react-code/          # 📚 Código React como referência
│       ├── MIGRATION_GUIDE.md  # Guia de migração
│       ├── features/        # Features de usuário (React)
│       ├── components/      # Componentes React
│       ├── contexts/        # State management React
│       ├── hooks/           # Custom hooks
│       ├── types/           # TypeScript types
│       └── lib/             # Utilitários e Supabase
│
├── lib/
│   ├── main.dart            # Entrada do app
│   ├── screens/             # Telas Flutter (a desenvolver)
│   ├── widgets/             # Widgets reutilizáveis
│   ├── models/              # Models Dart
│   ├── services/            # Serviços (Supabase, API)
│   └── providers/           # State management (Provider)
│
├── assets/
│   ├── images/              # Imagens
│   ├── icons/               # Ícones
│   └── fonts/               # Fontes
│
├── test/                    # Testes
├── pubspec.yaml             # Dependências
└── README.md                # Este arquivo
```

## 🚀 Como Usar

### Pré-requisitos

- Flutter SDK 3.0+
- Dart 3.0+
- Android Studio / Xcode
- Emulador ou dispositivo físico

### Instalação

```bash
# Instalar dependências
flutter pub get

# Rodar em desenvolvimento
flutter run

# Rodar em dispositivo específico
flutter run -d <device_id>
```

### Build

```bash
# Android (APK)
flutter build apk --release

# Android (App Bundle para Play Store)
flutter build appbundle --release

# iOS
flutter build ipa --release
```

## 🔧 Configuração

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
SUPABASE_URL=https://seu-project.supabase.co
SUPABASE_ANON_KEY=sua_chave_publica
```

### Firebase (Notificações Push)

1. Adicionar `google-services.json` em `android/app/`
2. Adicionar `GoogleService-Info.plist` em `ios/Runner/`

## 📚 Referência React

O diretório `reference/react-code/` contém o código React original das features de usuário. Use como referência para:

- Entender a lógica de negócio
- Ver estrutura de dados
- Compreender fluxos da aplicação
- Identificar integrações com Supabase

**Leia o [Guia de Migração](reference/react-code/MIGRATION_GUIDE.md)** para entender como converter React para Flutter.

## 🏗️ Tech Stack

- **Framework**: Flutter 3.0+
- **Linguagem**: Dart 3.0+
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **State Management**: Provider
- **Navegação**: Go Router
- **Notificações**: Firebase Cloud Messaging
- **HTTP**: Dio / HTTP package
- **Storage Local**: Shared Preferences / Hive

## 📦 Dependências Principais

```yaml
dependencies:
  flutter:
    sdk: flutter
  supabase_flutter: ^2.0.0
  provider: ^6.0.0
  go_router: ^12.0.0
  firebase_messaging: ^14.0.0
  dio: ^5.0.0
  shared_preferences: ^2.0.0
  cached_network_image: ^3.0.0
```

## 🎯 Roadmap de Desenvolvimento

### Fase 1: Setup e Estrutura Base
- [ ] Configurar projeto Flutter
- [ ] Integrar Supabase
- [ ] Configurar Firebase
- [ ] Criar models baseados em types React
- [ ] Setup de navegação (Go Router)
- [ ] Setup de state management (Provider)

### Fase 2: Autenticação
- [ ] Tela de Login
- [ ] Tela de Registro
- [ ] Recuperação de senha
- [ ] Persistência de sessão

### Fase 3: Rede Social
- [ ] Feed de posts
- [ ] Criar/editar posts
- [ ] Curtir e comentar
- [ ] Perfil do usuário
- [ ] Perfis públicos
- [ ] Seguir/deixar de seguir

### Fase 4: Marketplace Features
- [ ] Delivery (restaurantes)
- [ ] Eventos
- [ ] Viagens (hotéis)
- [ ] Serviços
- [ ] Shopping (produtos)

### Fase 5: Funcionalidades Auxiliares
- [ ] Carrinho de compras
- [ ] Favoritos
- [ ] Notificações
- [ ] Busca universal
- [ ] Histórico de atividades
- [ ] Configurações

### Fase 6: Polimento
- [ ] Animações e transições
- [ ] Modo escuro
- [ ] Internacionalização (i18n)
- [ ] Testes unitários
- [ ] Testes de integração

## 🔐 Autenticação

O app usa Supabase Auth para autenticação:

```dart
// Login
final response = await Supabase.instance.client.auth.signInWithPassword(
  email: email,
  password: password,
);

// Logout
await Supabase.instance.client.auth.signOut();

// Verificar sessão
final session = Supabase.instance.client.auth.currentSession;
```

## 📱 Plataformas Suportadas

- ✅ Android (API 21+)
- ✅ iOS (iOS 12+)
- 🔄 Web (planejado)

## 🧪 Testes

```bash
# Rodar todos os testes
flutter test

# Rodar testes com coverage
flutter test --coverage

# Rodar testes de integração
flutter test integration_test
```

## 📝 Convenções de Código

- **Arquivos**: `snake_case.dart`
- **Classes**: `PascalCase`
- **Variáveis/Funções**: `camelCase`
- **Constantes**: `UPPER_CASE`
- **Widgets**: Sempre `const` quando possível

## 🤝 Contribuindo

1. Consulte o código React em `reference/react-code/`
2. Implemente a feature equivalente em Flutter
3. Siga os padrões de código
4. Adicione testes
5. Documente mudanças

## 📧 Suporte

Para dúvidas sobre a migração React → Flutter, consulte:
- [MIGRATION_GUIDE.md](reference/react-code/MIGRATION_GUIDE.md)
- Documentação do projeto principal
- Código React de referência

---

**MEU AGITO - Seu Agito, Suas Escolhas** ❤️  
*Desenvolvido com Flutter + Supabase*
