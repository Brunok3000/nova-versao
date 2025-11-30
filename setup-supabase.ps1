#!/usr/bin/env pwsh
# setup-supabase.ps1 — Script para linkar Supabase e aplicar migrations automaticamente
# Uso: .\setup-supabase.ps1

# Cores de output
$successColor = 'Green'
$errorColor = 'Red'
$infoColor = 'Cyan'

Write-Host "=== Supabase Setup Script ===" -ForegroundColor $infoColor
Write-Host ""

# 1. Verificar CLI instalado
Write-Host "1. Verificando Supabase CLI..." -ForegroundColor $infoColor
$cliVersion = supabase --version 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ CLI encontrado: $cliVersion" -ForegroundColor $successColor
} else {
    Write-Host "✗ Supabase CLI não instalado. Instale com: npm install -g supabase" -ForegroundColor $errorColor
    exit 1
}

Write-Host ""

# 2. Perguntar credenciais (ou usar do .env.local)
$projectRef = "tsawlcecoltjepvpgyao"
$dbPassword = "Mortadela1@"
$accessToken = "sbp_a2a1afebcc453257a45363ccd191b2c4bab25195"

Write-Host "2. Credenciais extraídas:" -ForegroundColor $infoColor
Write-Host "   Project Ref: $projectRef"
Write-Host "   DB Password: ***" 
Write-Host "   Access Token: ***"
Write-Host ""

# 3. Linkar projeto
Write-Host "3. Linkando ao projeto remoto..." -ForegroundColor $infoColor
$env:SUPABASE_ACCESS_TOKEN = $accessToken
supabase link --project-ref $projectRef
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Projeto linkado com sucesso!" -ForegroundColor $successColor
} else {
    Write-Host "✗ Erro ao linkar. Verifique as credenciais." -ForegroundColor $errorColor
    exit 1
}

Write-Host ""

# 4. Aplicar migrations
Write-Host "4. Aplicando migrations..." -ForegroundColor $infoColor
supabase db push
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Migrations aplicadas com sucesso!" -ForegroundColor $successColor
} else {
    Write-Host "✗ Erro ao aplicar migrations." -ForegroundColor $errorColor
    exit 1
}

Write-Host ""
Write-Host "=== Setup concluído! ===" -ForegroundColor $successColor
Write-Host "Próximos passos:"
Write-Host "1. Acesse https://app.supabase.com/projects para verificar as tabelas"
Write-Host "2. Configure as variáveis de ambiente das Edge Functions"
Write-Host "3. Implemente as Edge Functions para criar business, convidar admin, etc."
