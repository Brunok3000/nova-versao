# Domínios do Projeto MEU AGITO

## Domínios Registrados

### App de Usuários (Flutter)
**Domínio:** `meuagito.com`

**Plataformas:**
- 🌐 Web (Flutter Web)
- 📱 Android (Play Store)
- 🍎 iOS (App Store)

**Conteúdo:**
- Rede social completa
- Marketplace (delivery, eventos, viagens, shop, serviços)
- Perfis de usuários
- Feed, posts, comentários
- Carrinho de compras
- Favoritos, notificações

**Tecnologia:** Flutter (multi-plataforma)

---

### Portal do Parceiro (React)
**Domínio:** `portaldoparceiromeuagito.com`

**Plataforma:**
- 🌐 Web apenas (React)

**Conteúdo:**
- Dashboard administrativo
- Gerenciamento de estabelecimentos
- Pedidos em tempo real
- Cardápio/produtos
- Financeiro e relatórios
- Marketing e promoções
- Avaliações
- Chat com clientes

**Tecnologia:** React + Vite

---

## Backend Compartilhado

Ambos os domínios usam o **mesmo backend Supabase**:

- **Database:** PostgreSQL (tabelas compartilhadas)
- **Auth:** Supabase Auth (mesmos usuários)
- **Storage:** Supabase Storage (imagens, arquivos)
- **Realtime:** Supabase Realtime (notificações, chat)

---

## Configuração Supabase

### URLs Permitidas (Site URL)

Adicionar no Supabase Dashboard → Authentication → URL Configuration:

```
https://meuagito.com
https://portaldoparceiromeuagito.com
http://localhost:5173
http://localhost:3000
```

### Redirect URLs

```
https://meuagito.com/auth/callback
https://portaldoparceiromeuagito.com/auth/callback
http://localhost:5173/auth/callback
http://localhost:3000/auth/callback
```

### CORS Origins

```
https://meuagito.com
https://portaldoparceiromeuagito.com
http://localhost:5173
http://localhost:3000
```

---

## Variáveis de Ambiente

### meuagito.com (Flutter)

**Arquivo:** `apps/app-flutter/.env`

```env
SUPABASE_URL=https://seu-project.supabase.co
SUPABASE_ANON_KEY=sua_chave_publica
APP_URL=https://meuagito.com
PARTNER_PORTAL_URL=https://portaldoparceiromeuagito.com
```

### portaldoparceiromeuagito.com (React)

**Arquivo:** `apps/app-web/.env.local`

```env
VITE_SUPABASE_URL=https://seu-project.supabase.co
VITE_SUPABASE_ANON_KEY=sua_chave_publica
VITE_APP_URL=https://portaldoparceiromeuagito.com
VITE_USER_APP_URL=https://meuagito.com
```

---

## Deploy

### meuagito.com

**Opções de hospedagem:**
- Firebase Hosting
- Netlify
- Vercel
- AWS S3 + CloudFront
- Servidor próprio

**Build:**
```bash
cd apps/app-flutter
flutter build web --release
# Deploy: build/web/
```

**DNS:**
```
A     @     <IP_do_servidor>
CNAME www   meuagito.com
```

### portaldoparceiromeuagito.com

**Opções de hospedagem:**
- Netlify
- Vercel
- Firebase Hosting
- AWS S3 + CloudFront
- Servidor próprio

**Build:**
```bash
cd apps/app-web
npm run build
# Deploy: dist/
```

**DNS:**
```
A     @     <IP_do_servidor>
CNAME www   portaldoparceiromeuagito.com
```

---

## SSL/HTTPS

Ambos os domínios **devem usar HTTPS** em produção:

- Let's Encrypt (gratuito)
- Cloudflare (gratuito + CDN)
- Certificado pago

**Importante:** Supabase requer HTTPS para produção.

---

## Comunicação Entre Domínios

### Deep Links

**Do portal para o app:**
```typescript
// Redirecionar parceiro para ver seu perfil no app
window.location.href = 'https://meuagito.com/profile/123';
```

**Do app para o portal:**
```dart
// Redirecionar usuário que é parceiro para o portal
launchUrl(Uri.parse('https://portaldoparceiromeuagito.com/partner/portal'));
```

### Compartilhamento de Sessão

Como ambos usam Supabase Auth:
- Sessão é gerenciada pelo Supabase
- Token JWT é armazenado localmente
- Não há compartilhamento automático entre domínios
- Usuário precisa fazer login em cada domínio

**Solução:** Implementar SSO (Single Sign-On) se necessário.

---

## Subdomínios Futuros (Opcional)

### Possíveis expansões:

```
api.meuagito.com          # API própria (se necessário)
admin.meuagito.com        # Admin interno (super admin)
blog.meuagito.com         # Blog/conteúdo
docs.meuagito.com         # Documentação pública
status.meuagito.com       # Status page
```

---

## Monitoramento

### Analytics

**Google Analytics:**
- Configurar para ambos os domínios
- Tracking IDs diferentes ou mesma propriedade

**Firebase Analytics:**
- Para apps mobile (Android/iOS)

### Uptime Monitoring

- UptimeRobot
- Pingdom
- StatusCake

---

## Segurança

### Headers de Segurança

Configurar em ambos os domínios:

```
Content-Security-Policy
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy
```

### Rate Limiting

- Implementar no Supabase Edge Functions
- Cloudflare (se usar)
- Nginx/Apache (se servidor próprio)

---

## Checklist de Deploy

### Antes do Deploy

- [ ] Registrar domínios
- [ ] Configurar DNS
- [ ] Obter certificados SSL
- [ ] Configurar Supabase URLs
- [ ] Testar em staging
- [ ] Configurar analytics
- [ ] Configurar monitoramento

### Deploy

- [ ] Build de produção (Flutter + React)
- [ ] Upload para servidor/hosting
- [ ] Verificar HTTPS
- [ ] Testar funcionalidades
- [ ] Verificar autenticação
- [ ] Verificar integração Supabase

### Pós-Deploy

- [ ] Monitorar erros
- [ ] Verificar performance
- [ ] Configurar backups
- [ ] Documentar processo

---

**Última atualização:** 30/11/2025  
**Status:** Domínios planejados, aguardando registro
