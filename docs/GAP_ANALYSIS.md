# 🎯 Roadmap de Implementações - MEU AGITO v2.1.0

**Data Atualização:** 26/11/2025 20:00  
**Estratégia:** 🎨 **React (MVP UI Completo)** → 📱 **Flutter (Apps Lojas)** → 💾 **Backend Supabase**  
**Status Atual:** ✅ 4/11 implementações concluídas (#1, #2, #3, #4)  
**Próximo:** ⏳ #5 - B2B Marketplace (era onde parou)

---

## 📂 Sobre os Projetos de Referência (Pasta `clones/`)

**4 projetos analisados:**
- Clone 1: App busca simples (24 arquivos)
- Clone 2: App com Context (27 arquivos)  
- **Clone 3: App completo** (63 arquivos) - Principal referência ⭐
- Clone 4: TripAdvisor (Next.js, 41 arquivos) - Referência visual

**Features aproveitadas do Clone 3:**
- Universal Search com filtros laterais → Adicionado como #10
- Stories estilo Instagram → Adicionado como #11
- Rating Bubbles (bolinhas verdes)
- Timeline de atividades melhorada

---

## ✅ Correções Técnicas Concluídas (5/5)

1. ✅ Tipo `any` em Search.tsx → Genéricos implementados
2. ✅ Tipo `any` em PartnerOrders.tsx → Type safety no cast
3. ✅ Tipo `any` em PartnerMenu.tsx → Omit e validação completa
4. ✅ Cast `as any` em PartnerChat.tsx → Ref tipada
5. ✅ Tipo `any` em PostCard.tsx → Comment[] recursivo

---

## 🎯 Lista Priorizada de Implementações

### 📊 Critérios de Priorização
1. **Impacto no Usuário** (Alto/Médio/Baixo)
2. **Complexidade** (Pequena/Média/Grande)
3. **Dependências** (Nenhuma/Algumas/Muitas)
4. **Valor de Negócio** (Crítico/Alto/Médio/Baixo)

---

## 🔴 #1 - Galeria de Imagens Interativa ✅ CONCLUÍDO
**Prioridade:** CRÍTICA  
**Esforço:** Pequeno (3-5 dias)  
**Status:** ✅ Implementado

### Implementação:
- Componente `ImageGallery.tsx` criado
- Integrado em todas páginas de detalhes
- Navegação, zoom, lightbox, thumbnails funcionando

---

## 🔴 #2 - Sistema de Avaliações Completo ✅ CONCLUÍDO
**Prioridade:** CRÍTICA  
**Esforço:** Médio (2 semanas)  
**Status:** ✅ Implementado

### Implementação:
- Modal de criação de avaliações
- Upload de fotos (UI)
- Filtros de avaliações
- ReviewsContext com mock data

---

## 🟡 #3 - Filtros Avançados e Busca ✅ CONCLUÍDO
**Prioridade:** ALTA  
**Esforço:** Médio (1 semana)  
**Status:** ✅ Implementado

### Implementação:
- Geolocalização mock
- Seletor de raio de busca
- Cálculo de distância (haversine)
- Sidebar de filtros
- Filtros: preço, avaliação, categorias

---

## 🟡 #4 - Modal de Reserva de Mesa ✅ CONCLUÍDO
**Prioridade:** MÉDIA  
**Esforço:** Pequeno (3-5 dias)  
**Status:** ✅ Implementado

### Implementação:
- Modal completo de reserva
- DateTimePicker customizado
- Validação de disponibilidade (mock)

---

## 🟡 #5 - Marketplace B2B para Parceiros ⏳ PRÓXIMO
**Prioridade:** MÉDIA  
**Impacto:** Alto - Nova vertical de negócio  
**Esforço:** Grande (3 semanas)  
**Status:** ⏳ **ERA ONDE VOCÊ PAROU**

### O que implementar:
- 4 novas páginas para parceiros
- Sistema de cotações (UI completa)
- Perfis B2B aprimorados
- Feed social B2B
- Conexões entre parceiros
- B2BContext (mock data completo)

### Arquivos a criar:
- `src/features/partner/marketplace/PartnerMarketplace.tsx`
- `src/features/partner/suppliers/PartnerSuppliers.tsx`
- `src/features/partner/quotes/PartnerQuotes.tsx`
- `src/features/partner/connections/PartnerConnections.tsx`
- `src/components/partner/SupplierCard.tsx`
- `src/components/partner/QuoteForm.tsx`
- `src/components/partner/QuoteCard.tsx`
- `src/components/partner/ConnectionsList.tsx`
- `src/contexts/B2BContext.tsx`

### Dados Mock a criar em `src/data/mock.ts`:
- SUPPLIERS (lista de fornecedores)
- QUOTES (cotações)
- B2B_CONNECTIONS (conexões)
- B2B_MESSAGES (mensagens B2B)

---

## 🟡 #6 - Sidebar de Atividade Social
**Prioridade:** MÉDIA  
**Esforço:** Pequeno (3-5 dias)  
**Status:** ⏳ Pendente

### O que implementar:
- Sidebar direita no SocialFeed
- "Meus Amigos" com status online (mock)
- "Tópicos em Alta" (trending)
- "Sugestões de Usuários"
- "Eventos Próximos"

### Arquivos a criar:
- `src/components/social/SocialSidebar.tsx`
- `src/components/social/FriendsList.tsx`
- `src/components/social/TrendingTopics.tsx`
- `src/components/social/UserSuggestions.tsx`

---

## 🟢 #7 - Detalhes Avançados do Catálogo
**Prioridade:** BAIXA  
**Esforço:** Médio (1 semana)  
**Status:** ⏳ Pendente

### O que implementar:
- Editor de ingredientes melhorado
- Calculadora de preços
- Upload múltiplo de imagens (UI)
- Reordenação drag & drop

### Componentes a criar:
- `src/components/partner/IngredientEditor.tsx`
- `src/components/partner/CalorieCalculator.tsx`
- `src/components/partner/ImageUploader.tsx`

---

## 🟢 #8 - Carrosséis Dinâmicos
**Prioridade:** BAIXA  
**Esforço:** Pequeno (2-3 dias)  
**Status:** ⏳ Pendente

### O que implementar:
- Transformar seções estáticas em carrosséis
- Usar biblioteca Swiper

### Arquivos a modificar:
- `src/features/user/portal/Portal.tsx`
- `src/features/user/delivery/DeliveryHome.tsx`
- `src/features/user/events/EventsHome.tsx`
- `src/features/user/shop/ShopHome.tsx`

---

## 🟢 #9 - Refinamentos UI/UX
**Prioridade:** BAIXA  
**Esforço:** Pequeno (1 semana)  
**Status:** ⏳ Pendente

### Itens a implementar:
- Empty State reutilizável
- Skeleton loaders
- Stories no feed (ver #11)
- Rating Stars reutilizável
- Login social (botões UI)
- Animações de transição
- Feedback tátil mobile

---

## 🔴 #10 - Universal Search (BONUS do Clone 3) ⭐
**Prioridade:** ALTA (opcional)  
**Esforço:** Grande (1 semana)  
**Status:** ⏳ Pendente  
**Fonte:** `clones/clone 3/src/pages/UniversalSearch.tsx`

### Por que adicionar:
- Busca mais poderosa que a atual (#3)
- Filtros laterais profissionais
- Drawer mobile integrado
- Tabs por categoria
- Contagem de resultados em tempo real

### O que implementar:
1. Reescrever `src/features/user/search/Search.tsx`
2. Sidebar de filtros responsiva
3. Tabs de categoria (all, delivery, events, travel, social)
4. ResultCard customizado por tipo
5. Empty states elegantes

### Arquivos a criar:
- `src/components/search/UniversalSearchFilters.tsx`
- `src/components/search/SearchTabs.tsx`
- `src/components/search/ResultCard.tsx`

---

## 🟡 #11 - Stories no Feed Social (BONUS do Clone 3) ⭐
**Prioridade:** MÉDIA (opcional)  
**Esforço:** Pequeno (2-3 dias)  
**Status:** ⏳ Pendente  
**Fonte:** `clones/clone 3/src/components/StoryRail.tsx`

### O que implementar:
- Componente StoryRail horizontal scrollável
- Avatar com gradiente (indicador de novo)
- Botão "+" para criar story (UI)
- Integrar no topo do SocialFeed

### Arquivos a criar:
- `src/components/social/StoryRail.tsx`
- `src/components/social/StoryAvatar.tsx`

---

## 📊 Métricas de Progresso

| # | Feature | Prioridade | Esforço | Status | Fonte |
|---|---------|------------|---------|--------|-------|
| - | Correções Técnicas | 🔴 | 2 dias | ✅ Concluído | - |
| 1 | Galeria de Imagens | 🔴 | 3-5 dias | ✅ Concluído | GAP Original |
| 2 | Sistema Avaliações | 🔴 | 2 semanas | ✅ Concluído | GAP Original |
| 3 | Filtros Avançados | 🟡 | 1 semana | ✅ Concluído | GAP Original |
| 4 | Reserva de Mesa | 🟡 | 3-5 dias | ✅ Concluído | GAP Original |
| **5** | **B2B Marketplace** | 🟡 | **3 semanas** | ⏳ **PRÓXIMO** | GAP Original |
| 6 | Sidebar Social | 🟡 | 3-5 dias | ⏳ Pendente | GAP Original |
| 7 | Catálogo Avançado | 🟢 | 1 semana | ⏳ Pendente | GAP Original |
| 8 | Carrosséis | 🟢 | 2-3 dias | ⏳ Pendente | GAP Original |
| 9 | Refinamentos UI | 🟢 | 1 semana | ⏳ Pendente | GAP Original |
| 10 | Universal Search | 🔴 | 1 semana | ⏳ Opcional | Clone 3 ⭐ |
| 11 | Stories Social | 🟡 | 2-3 dias | ⏳ Opcional | Clone 3 ⭐ |

**Progresso:** 4/11 concluídas (36%) → 7 features restantes  
**Tempo estimado:** ~6-7 semanas para completar tudo  
**Próximo:** #5 - B2B Marketplace (3 semanas)

---

## 🎯 ORDEM DE EXECUÇÃO FINAL

### FASE 1: React UI Completo (AGORA - 6-7 semanas)
```
✅ #1, #2, #3, #4 (concluídos)
⏳ #5 - B2B Marketplace (próximo)
⏳ #6, #7, #8, #9 (sequência)
⏳ #10, #11 (opcionais/bonus)
```

### FASE 2: Flutter (após React completo)
```
- Reescrever UI em Flutter
- Usar dados MOCK
- Publicar nas lojas
```

### FASE 3: Backend Supabase (por último)
```
- Criar schema
- Migrar mocks → real
- Ativar em produção
```

---

## ✅ Conclusão

**Status Atual:**
- ✅ Correções técnicas: 100%
- ✅ Refatoração Feature-Sliced: 100%
- ✅ Implementações #1-4: 100%
- ⏳ Implementações #5-11: Pendente

**Próximo Passo:**
🚀 **Implementar #5 - B2B Marketplace para Parceiros**

**Quer que eu comece a implementação?**
