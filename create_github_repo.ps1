<#
create_github_repo.ps1
Script para criar repositório no GitHub usando gh CLI e enviar (push) os arquivos do diretório atual.
Instruções:
- Instale Git (https://git-scm.com/) e GitHub CLI (https://cli.github.com/).
- Execute este script no PowerShell no diretório do seu projeto.
- O script tentará usar `gh` para criar o repo e dar push. Se não estiver autenticado, siga as instruções exibidas por `gh auth login`.
#>

param(
    [string]$RepoName = "new-project",
    [ValidateSet("public","private")][string]$Visibility = "private",
    [string]$Description = "",
    [string]$DefaultBranch = "main"
)

function Check-Command($cmd) {
    $which = Get-Command $cmd -ErrorAction SilentlyContinue
    return $which -ne $null
}

if (-not (Check-Command git)) {
    Write-Host "Git não encontrado. Instale Git antes de continuar: https://git-scm.com/" -ForegroundColor Red
    exit 1
}

if (-not (Check-Command gh)) {
    Write-Host "GitHub CLI (gh) não encontrado. Instale-o: https://cli.github.com/" -ForegroundColor Yellow
    Write-Host "Alternativa: crie o repositório manualmente no GitHub e depois adicione o remoto e faça push com git." -ForegroundColor Yellow
}

Write-Host "Usando as configurações:" -ForegroundColor Cyan
Write-Host "  RepoName: $RepoName" -ForegroundColor Cyan
Write-Host "  Visibility: $Visibility" -ForegroundColor Cyan
Write-Host "  Description: $Description" -ForegroundColor Cyan
Write-Host "  DefaultBranch: $DefaultBranch`n" -ForegroundColor Cyan

# Inicializar git se necessário
if (-not (Test-Path .git)) {
    Write-Host "Inicializando repositório git local..." -ForegroundColor Green
    git init
    git checkout -b $DefaultBranch
} else {
    Write-Host "Repositório git já inicializado." -ForegroundColor Green
    # Tentar garantir que estamos em $DefaultBranch
    try { git rev-parse --verify $DefaultBranch > $null 2>&1; if ($LASTEXITCODE -eq 0) { git checkout $DefaultBranch } else { git checkout -b $DefaultBranch } } catch { }
}

# Adicionar e commitar
Write-Host "Adicionando todos os arquivos e criando commit inicial..." -ForegroundColor Green
git add --all
if ((git status --porcelain) -ne $null -and (git status --porcelain) -ne "") {
    git commit -m "Initial commit"
} else {
    Write-Host "Nenhuma mudança para commitar. Pulando commit." -ForegroundColor Yellow
}

if (Check-Command gh) {
    # Verificar autenticação
    $auth = gh auth status 2>&1
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Você não está autenticado no gh. Rode 'gh auth login' e autentique-se antes de continuar." -ForegroundColor Yellow
        Write-Host "Tentando abrir instruções..." -ForegroundColor Yellow
        gh auth login
        exit 1
    }

    # Criar repositório e dar push
    $visibilityFlag = if ($Visibility -eq 'public') { '--public' } else { '--private' }
    Write-Host "Criando repositório no GitHub e realizando push (via gh)..." -ForegroundColor Green
    try {
        gh repo create $RepoName $visibilityFlag --description "$Description" --source . --remote origin --push --confirm
        Write-Host "Repositório criado e arquivos enviados com sucesso." -ForegroundColor Green
        gh repo view --web
    } catch {
        Write-Host "Falha ao criar repositório via gh: $_" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "gh CLI não disponível. Fornecendo passos manuais:" -ForegroundColor Yellow
    Write-Host "1) Vá para https://github.com/new e crie um repositório com o nome '$RepoName' (visibilidade: $Visibility)." -ForegroundColor Yellow
    Write-Host "2) Depois rode estes comandos (substitua USERNAME e REPO):" -ForegroundColor Yellow
    Write-Host "   git remote add origin https://github.com/<USERNAME>/$RepoName.git" -ForegroundColor Yellow
    Write-Host "   git branch -M $DefaultBranch" -ForegroundColor Yellow
    Write-Host "   git push -u origin $DefaultBranch" -ForegroundColor Yellow
}

Write-Host "Pronto. Se precisar, me diga o nome do repositório e eu posso verificar instruções adicionais ou criar um README/LICENCE automaticamente." -ForegroundColor Cyan
