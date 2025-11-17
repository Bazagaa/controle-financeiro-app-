# 📦 Como Criar o Instalador

## Gerar o Executável/Instalador para Windows

Execute o comando abaixo para criar o instalador:

```powershell
npm run build
```

O instalador será criado na pasta `dist/` com o nome:
- `Controle Financeiro Setup 1.0.0.exe`

## O que o Instalador Faz

O instalador criado:
- ✅ Instala o programa automaticamente
- ✅ Cria atalho na Área de Trabalho
- ✅ Cria atalho no Menu Iniciar
- ✅ Permite escolher o local de instalação
- ✅ Inclui desinstalador
- ✅ Usa o ícone personalizado de finanças

## Distribuição

Após a criação, você pode:
1. Compartilhar o arquivo `.exe` da pasta `dist/`
2. Qualquer pessoa pode instalar clicando duas vezes
3. Não precisa de Node.js ou outras dependências
4. Funciona em qualquer Windows 10/11

## Tamanho do Instalador

O instalador terá aproximadamente 150-200 MB (inclui o Electron e todas as dependências).

## Requisitos para Criar

- Node.js instalado (já tem ✅)
- Dependências instaladas (`npm install` - já feito ✅)
- Windows 10 ou superior

## Testar Localmente

Para testar antes de criar o instalador:

```powershell
npm start
```
