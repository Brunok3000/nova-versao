# 📘 MEU AGITO - Documentação Técnica e Funcional

**Versão:** 2.0.0
**Data de Atualização:** 2025
**Stack Tecnológica:** React, TypeScript, Tailwind CSS, Framer Motion, React Router DOM, Context API.

---

## 1. Visão Geral do Projeto
O **MEU AGITO** é um "Super App" que centraliza múltiplas verticais de negócios (Delivery, Eventos, Viagens, Serviços e Shopping) em uma única plataforma social e interativa. O aplicativo foca em uma experiência de usuário fluida (UX), utilizando animações ricas, glassmorphism e transições de estado complexas.

---

## 2. Estrutura de Diretórios e Arquitetura

### 2.1. Core (`src/`)
*   **`main.tsx`**: Ponto de entrada. Envolve a aplicação com todos os Context Providers (`AppProvider`, `ToastProvider`, `SocialProvider`, `FavoritesProvider`, `CartProvider`).
*   **`App.tsx`**: Gerenciador de Rotas. Define rotas públicas (Auth) e rotas protegidas envolvidas pelo `AppShell`.
*   **`types/index.ts`**: Definições de tipos TypeScript globais (User, Post, Restaurant, Event, Place, Service, Product).

### 2.2. Gerenciamento de Estado (Context API)
A aplicação utiliza contextos globais para persistência de estado durante a navegação:
1.  **`CartContext`**:
    *   Gerencia itens do carrinho (`items`), total (`cartTotal`) e contagem (`cartCount`).
    *   Lógica inteligente de adição: Incrementa quantidade se o ID for igual, ou adiciona novo item.
    *   Suporta múltiplos tipos de itens (comida, ingressos, reservas, produtos) com detalhes personalizados (ex: datas, tamanhos).
2.  **`FavoritesContext`**:
    *   Armazena lista de itens favoritos (`favorites`).
    *   Verifica duplicidade (`isFavorite`) e permite alternar estado (`toggleFavorite`).
3.  **`SocialContext`**:
    *   Gerencia o feed de postagens (`posts`).
    *   Permite criar novos posts (`addPost`) dinamicamente, inclusive via compartilhamento de produtos.
4.  **`ToastContext`**:
    *   Sistema de notificações toast flutuantes (`addToast`) com auto-dismiss de 3 segundos.

---

## 3. Navegação e Layout (`AppShell.tsx`)

O layout é responsivo e adapta-se drasticamente entre Mobile e Desktop.

### 3.1. Desktop (Sidebar Lateral)
*   **Posição:** Fixa à esquerda.
*   **Elementos:** Logo, Links de Navegação, Link de Notificações (com badge de não lido), Link de Carrinho (com contador), Perfil do Usuário.
*   **Interação:** Hover states com glassmorphism e indicador ativo animado (`framer-motion`).

### 3.2. Mobile (Header + Bottom Nav)
*   **Header Superior:**
    *   Esquerda: Logo.
    *   Direita: **Carrinho** (primeiro) e **Notificações** (segundo).
*   **Bottom Navigation (Barra Inferior):**
    *   5 Ícones: Social, Favoritos, Destaques (Central/Flutuante), Atividades, Config.
    *   **Botão Destaques:** Possui destaque visual (gradiente) mesmo quando inativo, invertendo as cores quando ativo.

---

## 4. Verticais de Negócio (Fluxos Detalhados)

### 4.1. Portal (Home) - `src/pages/Portal.tsx`
*   **Hero:** Saudação e Barra de Busca Global com botão de Filtros Avançados.
*   **Acesso Rápido:** Grid de cards para as 5 verticais.
*   **Filtros Avançados (Modal):**
    *   Permite filtrar por Localização.
    *   Dropdown de Categoria Principal (Delivery, Eventos, etc.).
    *   Dropdown de Sub-filtros dinâmicos baseados na categoria escolhida (ex: Delivery -> Cozinha Italiana).
*   **Destaques:** Seções horizontais mostrando prévias de Eventos e Restaurantes.

### 4.2. Delivery (Comida)
*   **Home (`DeliveryHome.tsx`):** Busca vertical, Banners promocionais, Filtros de categoria (chips), Lista de restaurantes.
*   **Detalhes (`RestaurantDetails.tsx`):**
    *   Header com imagem, nota e tempo de entrega.
    *   **Ação:** Botão de Favoritar e Compartilhar no topo.
    *   **Interação de Parceiro:** Clicar no nome do restaurante abre o `PartnerProfileModal`.
    *   **Cardápio:** Lista de itens. Botão "Adicionar" insere o item diretamente no carrinho.

### 4.3. Eventos (Ingressos)
*   **Home (`EventsHome.tsx`):** Lista de cards grandes com data, local e preço.
*   **Detalhes (`EventDetails.tsx`):**
    *   Informações completas.
    *   **Seleção de Ingressos (Modal):**
        *   Não adiciona direto ao carrinho. Abre um modal.
        *   Lista setores e tipos (Inteira, Meia, Social).
        *   Contadores individuais para cada tipo.
        *   Calcula subtotal em tempo real.
        *   Adiciona múltiplos itens ao carrinho de uma vez.

### 4.4. Viagens (Hotéis e Reservas)
*   **Home (`TravelHome.tsx`):** Hero inspiracional, Lista de destinos.
*   **Detalhes (`TravelDetails.tsx`):**
    *   **Lógica de Datas:** Calcula automaticamente o número de noites (`date-fns`) baseado no Check-in e Check-out.
    *   **Seleção de Quarto:** Lista acomodações com fotos e comodidades.
    *   **Validação de Capacidade:** Botão "Reservar" bloqueia se o número de hóspedes (configurável na sidebar) exceder a capacidade do quarto.
    *   **Revisão (Modal):** Antes de ir ao carrinho, abre um modal para revisar datas, editar hóspedes e adicionar observações especiais.

### 4.5. Serviços (Agendamento)
*   **Home (`ServicesHome.tsx`):** Categorias (Beleza, Saúde, etc.), Lista de estabelecimentos.
*   **Detalhes (`ServiceDetails.tsx`):**
    *   Status (Aberto/Fechado), Avaliação.
    *   Lista de serviços com preços e duração.
    *   **Agendamento (Modal):**
        *   Calendário interativo para escolha do dia.
        *   Grid de horários disponíveis (`TIME_SLOTS`).
        *   Validação: Só permite adicionar ao carrinho se Dia e Hora forem selecionados.

### 4.6. Shopping (E-commerce)
*   **Home (`ShopHome.tsx`):** Vitrine de produtos.
*   **Detalhes (`ProductDetails.tsx`):**
    *   Galeria de imagens.
    *   **Variações:** Seletores visuais de **Cor** (círculos coloridos) e **Tamanho** (botões).
    *   **Validação:** Impede adicionar ao carrinho sem selecionar as variações obrigatórias.
    *   Controle de quantidade.

---

## 5. Funcionalidades Transversais

### 5.1. Busca Global (`src/pages/Search.tsx`)
*   Acessível via `Portal` ou URL direta.
*   Recebe parâmetros `q` (query), `type` (categoria) e `subfilter`.
*   Realiza busca em **todos** os arrays de dados (`mock.ts`) simultaneamente.
*   Exibe resultados segmentados por seção (Restaurantes, Eventos, etc.).

### 5.2. Carrinho de Compras (`src/pages/Cart.tsx`)
*   Lista unificada de todos os itens (comida, ingresso, hotel, produto).
*   Exibe detalhes específicos (ex: "Check-in: 15/10", "Cor: Azul").
*   Permite alterar quantidade ou remover itens.
*   **Checkout:** Botão "Finalizar Compra" abre o `PostActivityModal`.

### 5.3. Social Feed (`src/pages/social/SocialFeed.tsx`)
*   Feed estilo rede social com posts de usuários e parceiros.
*   **Interatividade:** Curtir, Comentar (mock), Compartilhar.
*   **Criação:** Widget para postar texto/foto.
*   **Integração:** Ao finalizar uma compra, o app sugere postar a atividade no feed.

### 5.4. Atividades (`src/pages/Activity.tsx`)
*   Histórico e Agenda do usuário.
*   **Calendário:** Visualização mensal interativa. Clicar em um dia filtra as atividades.
*   **Lista:** Cards detalhados de pedidos passados e futuros.
*   **Filtros:** Por Tipo (Delivery, Evento...) e Status (Pendente, Concluído).

### 5.5. Favoritos (`src/pages/Favorites.tsx`)
*   Galeria centralizada de tudo que o usuário favoritou.
*   Links diretos para as páginas de detalhes correspondentes.

---

## 6. Componentes de UI Específicos

### 6.1. Modais (`src/components/modals/`)
*   **`PartnerProfileModal`**: Acionado ao clicar no nome de um estabelecimento. Pergunta se o usuário quer visitar o perfil social da marca.
*   **`PostActivityModal`**: Acionado após o Checkout. Gamifica a experiência sugerindo compartilhar a compra no feed ou favoritar o item.

### 6.2. Botões de Ação (`ActionButtons.tsx`)
*   Componente reutilizável contendo o ícone de **Coração** (Favoritar) e **Compartilhar**.
*   Usado consistentemente nos headers de todas as páginas de detalhes.
*   O botão de compartilhar abre um mini-popover para escrever uma legenda rápida e postar no feed.

---

## 7. Dados e Mock (`src/data/mock.ts`)
O projeto utiliza um arquivo centralizado de dados fictícios para simular o backend.
*   `CURRENT_USER`: Dados do usuário logado.
*   `POSTS`: Feed inicial.
*   `RESTAURANTS`, `EVENTS`, `PLACES`, `SERVICES`, `PRODUCTS`: Catálogos de itens.
*   `PORTAL_CATEGORIES`: Configuração das categorias de busca.

---

## 8. Fluxos de Usuário (User Journeys)

### Fluxo de Compra (Ex: Viagem)
1.  Usuário acessa **Viajar**.
2.  Seleciona um Hotel (`TravelDetails`).
3.  Define datas no calendário e número de hóspedes.
4.  Escolhe um quarto disponível e clica em **Reservar**.
5.  Revisa os dados no Modal de Reserva.
6.  Confirma -> Item vai para o **Carrinho**.
7.  Acessa o Carrinho, revisa totais e clica em **Finalizar**.
8.  Recebe sugestão de compartilhar (`PostActivityModal`).
9.  É redirecionado para **Atividades**.

### Fluxo Social
1.  Usuário acessa um Produto.
2.  Clica no botão **Compartilhar** (topo da tela).
3.  Escreve "Olha que tênis legal!".
4.  Confirma.
5.  O post aparece imediatamente no **Feed Social**.

---

## 9. Próximos Passos (Sugestões de Evolução)
*   Integração real com Supabase (Auth e Database).
*   Implementação de Gateway de Pagamento real no Checkout.
*   Sistema de Chat entre usuário e parceiro.
*   Mapas interativos para localização de estabelecimentos.
