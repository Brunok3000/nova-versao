# Guia de Instalação do Flutter - Windows

## Pré-requisitos

- Windows 10 ou superior (64-bit)
- Espaço em disco: ~2.5 GB
- Git para Windows

---

## Passo 1: Download do Flutter SDK

### Opção A: Download Direto (Recomendado)

1. Acesse: https://docs.flutter.dev/get-started/install/windows
2. Baixe o Flutter SDK (arquivo .zip)
3. Extraia para `C:\src\flutter` (ou local de sua preferência)

### Opção B: Via Git

```powershell
cd C:\src
git clone https://github.com/flutter/flutter.git -b stable
```

---

## Passo 2: Adicionar Flutter ao PATH

### Via Interface Gráfica:

1. Pesquise "Variáveis de Ambiente" no menu Iniciar
2. Clique em "Editar as variáveis de ambiente do sistema"
3. Clique em "Variáveis de Ambiente"
4. Em "Variáveis do sistema", encontre "Path" e clique em "Editar"
5. Clique em "Novo" e adicione: `C:\src\flutter\bin`
6. Clique em "OK" em todas as janelas

### Via PowerShell (Admin):

```powershell
[Environment]::SetEnvironmentVariable(
    "Path",
    [Environment]::GetEnvironmentVariable("Path", "Machine") + ";C:\src\flutter\bin",
    "Machine"
)
```

**IMPORTANTE:** Feche e reabra o PowerShell/Terminal após adicionar ao PATH

---

## Passo 3: Verificar Instalação

Abra um **novo** PowerShell e execute:

```powershell
flutter --version
flutter doctor
```

O comando `flutter doctor` mostrará o que está faltando.

---

## Passo 4: Instalar Dependências

### Android Studio (para desenvolvimento Android)

1. **Download**: https://developer.android.com/studio
2. **Instalar** Android Studio
3. Durante instalação, marcar:
   - Android SDK
   - Android SDK Platform
   - Android Virtual Device

4. **Abrir Android Studio**:
   - More Actions → SDK Manager
   - SDK Platforms: Marcar Android 13.0 (API 33) ou superior
   - SDK Tools: Marcar:
     - Android SDK Build-Tools
     - Android SDK Command-line Tools
     - Android Emulator
     - Android SDK Platform-Tools

5. **Aceitar licenças**:
```powershell
flutter doctor --android-licenses
```
(Digite 'y' para aceitar todas)

### Visual Studio (para desenvolvimento Windows - Opcional)

1. **Download**: https://visualstudio.microsoft.com/downloads/
2. Instalar "Desktop development with C++"

### Chrome (para desenvolvimento Web)

- Flutter web funciona com Chrome
- Já deve estar instalado

---

## Passo 5: Configurar Flutter

```powershell
# Habilitar plataformas
flutter config --enable-web
flutter config --enable-windows-desktop

# Verificar novamente
flutter doctor -v
```

---

## Passo 6: Criar Emulador Android (Opcional)

### Via Android Studio:

1. Abrir Android Studio
2. More Actions → Virtual Device Manager
3. Create Device
4. Escolher um dispositivo (ex: Pixel 6)
5. Escolher system image (ex: API 33)
6. Finish

### Via Linha de Comando:

```powershell
# Listar devices disponíveis
flutter emulators

# Criar emulador
flutter emulators --create --name pixel_6

# Iniciar emulador
flutter emulators --launch pixel_6
```

---

## Passo 7: Testar Flutter

```powershell
# Criar app de teste
flutter create test_app
cd test_app

# Listar dispositivos disponíveis
flutter devices

# Rodar no Chrome
flutter run -d chrome

# Rodar no emulador Android (se criado)
flutter run -d emulator-5554

# Rodar no Windows
flutter run -d windows
```

---

## Passo 8: Configurar VS Code (Opcional mas Recomendado)

1. **Instalar VS Code**: https://code.visualstudio.com/

2. **Instalar Extensões**:
   - Flutter (Dart Code)
   - Dart

3. **Configurar**:
   - Ctrl+Shift+P → "Flutter: New Project"
   - Selecionar SDK path: `C:\src\flutter`

---

## Verificação Final

Execute este comando e verifique se tudo está ✓:

```powershell
flutter doctor -v
```

**Resultado esperado:**
```
[✓] Flutter (Channel stable, 3.x.x)
[✓] Windows Version (Installed version of Windows is version 10 or higher)
[✓] Android toolchain - develop for Android devices
[✓] Chrome - develop for the web
[✓] Visual Studio - develop Windows apps (opcional)
[✓] VS Code (opcional)
[✓] Connected device (se tiver emulador rodando)
```

---

## Solução de Problemas Comuns

### "flutter não é reconhecido"
- Verifique se adicionou ao PATH corretamente
- Feche e reabra o terminal
- Reinicie o computador se necessário

### "Android licenses not accepted"
```powershell
flutter doctor --android-licenses
```

### "cmdline-tools component is missing"
- Abrir Android Studio
- SDK Manager → SDK Tools
- Marcar "Android SDK Command-line Tools"

### Erro de permissão
- Execute PowerShell como Administrador

---

## Próximos Passos

Após instalação bem-sucedida:

1. Volte para o projeto:
```powershell
cd C:\Users\Bruno\Desktop\app01\apps\app-flutter
```

2. Instale dependências:
```powershell
flutter pub get
```

3. Rode o app:
```powershell
flutter run -d chrome
```

---

## Links Úteis

- **Documentação Oficial**: https://docs.flutter.dev/
- **Pub.dev** (pacotes): https://pub.dev/
- **Flutter Samples**: https://flutter.github.io/samples/
- **Codelabs**: https://docs.flutter.dev/codelabs

---

**Tempo estimado de instalação:** 30-60 minutos

**Após instalar, me avise para continuarmos a FASE 1!** 🚀
