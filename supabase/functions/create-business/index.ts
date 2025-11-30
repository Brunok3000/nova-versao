// Edge Function: create-business
// Esqueleto para ser usado com Supabase Edge Functions / Deno or Node
// Não inclui keys; usa o JWT da requisição para identificar o usuário

import { serve } from 'std/server'

serve(async (req) => {
  try {
    const jwt = req.headers.get('authorization') || ''
    // Validar JWT / obter user_id via supabase auth (ou passar pelo gateway)

    const body = await req.json()
    const { business_name, slug, description, settings } = body
    if (!business_name) return new Response(JSON.stringify({ error: 'business_name required' }), { status: 400 })

    // Exemplo: chamar Supabase REST API ou usar client no runtime com SERVICE_ROLE_KEY (em server env)
    // Aqui apenas retornamos payload de exemplo
    const created = {
      id: 'temp-id',
      business_name,
      slug: slug || business_name.toLowerCase().replace(/\s+/g, '-'),
      description: description || null,
      settings: settings || {},
      owner: 'current-user-id-from-jwt'
    }

    return new Response(JSON.stringify({ data: created }), { status: 201, headers: { 'Content-Type': 'application/json' } })
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), { status: 500 })
  }
})
