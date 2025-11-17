# 💰 Controle Financeiro

Programa desktop para Windows de controle financeiro pessoal com interface minimalista e elegante.

## ✨ Funcionalidades

### 📊 Dashboard Principal
- **Salário Mensal**: Configure sua renda mensal
- **Receita Automática**: Cálculo automático do saldo (Salário - Despesas)
- **Cards de Controle**: Visualização organizada de todas as despesas

### 💳 Tipos de Despesas

#### 1. Contas Fixas
- Despesas mensais recorrentes
- Marcar como pago/não pago
- Adicionar, editar e excluir

#### 2. Faturas (Cartões de Crédito)
- Gerenciar múltiplos cartões
- Limite de crédito por cartão
- Adicionar compras parceladas
- Controle de parcelas já pagas
- Total automático por fatura

#### 3. Contas Extras
- Despesas eventuais
- Suporte para parcelamento
- Acompanhamento de parcelas pagas

### 📅 Histórico Mensal
- Salvamento automático ao mudar de mês
- Consulta de meses anteriores
- Visualização completa de todas as despesas
- Comparação de períodos

## 🎨 Interface

- **Design Minimalista**: Fundo branco, textos pretos
- **Fonte**: Poiret One (elegante e legível)
- **Animações**: Transições suaves ao marcar como pago
- **Responsivo**: Tamanho mínimo de 1200x700px

## 📦 Instalação

### ✅ Instalador Pronto!

**O instalador está localizado em:**
```
dist/Controle Financeiro Setup 1.0.0.exe
```

**Tamanho**: Aproximadamente 72 MB

### Como Instalar

1. Clique duas vezes no arquivo `Controle Financeiro Setup 1.0.0.exe`
2. Escolha o local de instalação (ou use o padrão)
3. Aguarde a instalação
4. O programa criará atalhos automáticos:
   - Na Área de Trabalho
   - No Menu Iniciar

### Requisitos do Sistema

- Windows 10 ou superior (x64)
- 200 MB de espaço em disco
- **Não requer** Node.js, npm ou outras dependências

## 🚀 Como Usar

### Primeira Configuração

1. Abra o programa pelo atalho criado
2. Clique em "Adicionar Salário"
3. Digite seu salário mensal
4. Clique em Salvar

### Adicionar Despesas

**Contas Fixas:**
1. No card "Contas Fixas", clique em "+ Adicionar Item"
2. Preencha o nome e valor
3. Clique em Salvar

**Faturas (Cartões):**
1. No card "Faturas", clique em "+ Adicionar Fatura"
2. Digite o nome do cartão e limite
3. Clique na fatura criada para adicionar compras
4. Para compras parceladas, especifique o número de parcelas

**Contas Extras:**
1. No card "Contas Extras", clique em "+ Adicionar Item"
2. Preencha nome, valor e parcelas (se aplicável)
3. Atualize "Quantas parcelas já foram pagas?"

### Marcar como Pago

- Clique no botão "Marcar como pago" em qualquer despesa
- O item ficará com visual diferente (opacidade reduzida)
- Para desmarcar, clique novamente

### Ver Histórico

1. Clique no botão "📅 Ver Histórico"
2. Selecione o mês desejado
3. Visualize todas as despesas daquele período

## 💾 Armazenamento de Dados

Os dados são salvos automaticamente em:
```
C:\Users\[SeuUsuário]\AppData\Roaming\controle-financeiro\financial-data.json
```

### Backup

**Para fazer backup:**
1. Copie o arquivo `financial-data.json` do caminho acima

**Para restaurar:**
1. Substitua o arquivo no mesmo local

## 📅 Renovação Automática Mensal

O sistema detecta automaticamente a mudança de mês e:
- ✅ Salva o resumo do mês anterior no histórico
- ✅ Reseta o status de "pago" das contas fixas
- ✅ Atualiza parcelas de itens parcelados
- ✅ Remove itens únicos que foram pagos

## 🛠️ Para Desenvolvedores

### Estrutura do Projeto

```
programa de controle financeiro/
├── assets/
│   ├── icon.svg          # Ícone fonte (vetorial)
│   ├── icon.ico          # Ícone Windows
│   └── icon-*.png        # Ícones em diversos tamanhos
├── dist/                 # Instalador gerado ✨
│   └── Controle Financeiro Setup 1.0.0.exe
├── main.js               # Processo principal Electron
├── index.html            # Interface do usuário
├── styles.css            # Estilos minimalistas
├── app.js                # Lógica da aplicação
├── generate-icons.js     # Script para gerar ícones
├── package.json          # Configurações do projeto
├── BUILD.md              # Instruções de build
└── README.md             # Este arquivo
```

### Executar em Desenvolvimento

```powershell
npm install
npm start
```

### Gerar Novo Instalador

```powershell
# 1. Gerar ícones (se modificou o icon.svg)
npm run generate-icons

# 2. Criar instalador
npm run build
```

O novo instalador será criado em `dist/Controle Financeiro Setup 1.0.0.exe`

### Tecnologias Utilizadas

- **Electron 27**: Framework para aplicações desktop
- **Node.js**: Backend para persistência de dados
- **Google Fonts**: Fonte Poiret One
- **Sharp**: Conversão de imagens SVG→PNG
- **to-ico**: Criação de ícones .ico para Windows
- **electron-builder**: Empacotamento e instalador NSIS

## 📝 Licença

MIT License - Você pode usar, modificar e distribuir livremente.

## 👤 Autor

Bazaga

---

**Versão**: 1.0.0  
**Data**: Janeiro 2025  
**Plataforma**: Windows 10/11 (x64)
