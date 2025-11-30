# Script para adicionar Flutter ao PATH
# Execute como Administrador

# IMPORTANTE: Ajuste o caminho abaixo para onde você extraiu o Flutter
$flutterPath = "C:\src\flutter\bin"

# Verificar se o caminho existe
if (-not (Test-Path $flutterPath)) {
    Write-Host "ERRO: Caminho não encontrado: $flutterPath" -ForegroundColor Red
    Write-Host "Por favor, ajuste a variável `$flutterPath no script para o local correto" -ForegroundColor Yellow
    exit
}

# Obter PATH atual
$currentPath = [Environment]::GetEnvironmentVariable("Path", "Machine")

# Verificar se Flutter já está no PATH
if ($currentPath -like "*$flutterPath*") {
    Write-Host "Flutter já está no PATH!" -ForegroundColor Green
    exit
}

# Adicionar Flutter ao PATH
try {
    $newPath = $currentPath + ";" + $flutterPath
    [Environment]::SetEnvironmentVariable("Path", $newPath, "Machine")
    Write-Host "✓ Flutter adicionado ao PATH com sucesso!" -ForegroundColor Green
    Write-Host ""
    Write-Host "IMPORTANTE: Feche e reabra o PowerShell/Terminal para aplicar as mudanças" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Depois execute: flutter --version" -ForegroundColor Cyan
} catch {
    Write-Host "ERRO ao adicionar ao PATH: $_" -ForegroundColor Red
    Write-Host "Tente adicionar manualmente via Variáveis de Ambiente" -ForegroundColor Yellow
}
