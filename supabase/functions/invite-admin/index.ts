// Edge Function: invite-admin
// Recebe { business_id, invited_email, role } e cria convite (gera token) e envia email (integração por adicionar)
import { serve } from 'std/server'
import { v4 as uuidv4 } from 'https://deno.land/std@0.170.0/uuid/mod.ts'

serve(async (req) => {
  try {
    const body = await req.json()
    const { business_id, invited_email, role } = body
    if (!business_id || !invited_email) return new Response(JSON.stringify({ error: 'business_id and invited_email required' }), { status: 400 })

    // Gerar token de convite (exemplo: uuid)
    const token = uuidv4.generate()

    // A função real deverá inserir em admin_invitations usando uma conexão segura ao DB
    const invitation = {
      id: 'temp-id',
      business_id,
      invited_email,
      token,
      role: role || 'admin'
    }

    // TODO: enviar email com link que contém o token

    return new Response(JSON.stringify({ data: invitation }), { status: 201, headers: { 'Content-Type': 'application/json' } })
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), { status: 500 })
  }
})
