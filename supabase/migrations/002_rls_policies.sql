-- 002_rls_policies.sql
-- Políticas RLS iniciais (exemplo). Revise cuidadosamente antes de aplicar em produção.

-- Habilitar RLS nas tabelas sensíveis
alter table public.businesses enable row level security;
alter table public.business_admins enable row level security;
alter table public.admin_invitations enable row level security;
alter table public.followers enable row level security;
alter table public.posts enable row level security;
alter table public.catalog_items enable row level security;
alter table public.push_tokens enable row level security;

-- businesses: SELECT público (lojas são públicas), INSERT para usuários autenticados,
-- UPDATE/DELETE apenas owner ou admins
create policy "businesses_select_public" on public.businesses for select using (true);
create policy "businesses_insert_auth" on public.businesses for insert with check (auth.uid() IS NOT NULL);
create policy "businesses_update_owner_or_admin" on public.businesses for update using (
  auth.uid() = owner_id OR
  EXISTS(SELECT 1 FROM public.business_admins ba WHERE ba.business_id = public.businesses.id AND ba.profile_id = auth.uid())
) with check (
  auth.uid() = owner_id OR
  EXISTS(SELECT 1 FROM public.business_admins ba WHERE ba.business_id = public.businesses.id AND ba.profile_id = auth.uid())
);
create policy "businesses_delete_owner" on public.businesses for delete using (auth.uid() = owner_id);

-- business_admins: owner pode inserir/remover admins
create policy "business_admins_insert_owner" on public.business_admins for insert with check (
  EXISTS(SELECT 1 FROM public.businesses b WHERE b.id = new.business_id AND b.owner_id = auth.uid())
);
create policy "business_admins_delete_owner_or_self" on public.business_admins for delete using (
  EXISTS(SELECT 1 FROM public.businesses b WHERE b.id = public.business_admins.business_id AND b.owner_id = auth.uid())
  OR public.business_admins.profile_id = auth.uid()
);

-- admin_invitations: apenas owner pode criar convite; aceitar será feito via Edge Function
create policy "admin_invitations_insert_owner" on public.admin_invitations for insert with check (
  EXISTS(SELECT 1 FROM public.businesses b WHERE b.id = new.business_id AND b.owner_id = auth.uid())
);
create policy "admin_invitations_select_public" on public.admin_invitations for select using (
  EXISTS(SELECT 1 FROM public.businesses b WHERE b.id = public.admin_invitations.business_id AND b.owner_id = auth.uid())
  OR public.admin_invitations.invited_profile_id = auth.uid()
);

-- followers: cada user pode inserir seu próprio follow; SELECT público para contar seguidores
create policy "followers_insert_own" on public.followers for insert with check (auth.uid() = new.follower_profile_id);
create policy "followers_select_public" on public.followers for select using (true);
create policy "followers_delete_own" on public.followers for delete using (auth.uid() = public.followers.follower_profile_id OR
  EXISTS(SELECT 1 FROM public.businesses b WHERE b.id = public.followers.business_id AND b.owner_id = auth.uid())
);

-- posts: permitir postar como pessoa (author_profile_id) ou como business (verificar admin)
create policy "posts_insert_author_or_admin" on public.posts for insert with check (
  (auth.uid() IS NOT NULL AND new.author_profile_id = auth.uid()) OR
  (new.business_id IS NOT NULL AND EXISTS(SELECT 1 FROM public.business_admins ba WHERE ba.business_id = new.business_id AND ba.profile_id = auth.uid()))
);
create policy "posts_select_public" on public.posts for select using (true);
create policy "posts_update_owner_or_author" on public.posts for update using (
  auth.uid() = public.posts.author_profile_id OR
  (public.posts.business_id IS NOT NULL AND EXISTS(SELECT 1 FROM public.business_admins ba WHERE ba.business_id = public.posts.business_id AND ba.profile_id = auth.uid()))
) with check (
  auth.uid() = new.author_profile_id OR
  (new.business_id IS NOT NULL AND EXISTS(SELECT 1 FROM public.business_admins ba WHERE ba.business_id = new.business_id AND ba.profile_id = auth.uid()))
);

-- catalog_items: somente owner/admin pode inserir/atualizar
create policy "catalog_insert_owner_or_admin" on public.catalog_items for insert with check (
  EXISTS(SELECT 1 FROM public.businesses b WHERE b.id = new.business_id AND b.owner_id = auth.uid()) OR
  EXISTS(SELECT 1 FROM public.business_admins ba WHERE ba.business_id = new.business_id AND ba.profile_id = auth.uid())
);
create policy "catalog_select_public" on public.catalog_items for select using (public.catalog_items.visible = true);
create policy "catalog_update_owner_or_admin" on public.catalog_items for update using (
  EXISTS(SELECT 1 FROM public.businesses b WHERE b.id = public.catalog_items.business_id AND b.owner_id = auth.uid()) OR
  EXISTS(SELECT 1 FROM public.business_admins ba WHERE ba.business_id = public.catalog_items.business_id AND ba.profile_id = auth.uid())
) with check (
  EXISTS(SELECT 1 FROM public.businesses b WHERE b.id = new.business_id AND b.owner_id = auth.uid()) OR
  EXISTS(SELECT 1 FROM public.business_admins ba WHERE ba.business_id = new.business_id AND ba.profile_id = auth.uid())
);

-- push_tokens: cada usuário só controla seus tokens
create policy "push_tokens_insert_own" on public.push_tokens for insert with check (auth.uid() = new.user_id);
create policy "push_tokens_select_own" on public.push_tokens for select using (auth.uid() = public.push_tokens.user_id);
create policy "push_tokens_delete_own" on public.push_tokens for delete using (auth.uid() = public.push_tokens.user_id);
