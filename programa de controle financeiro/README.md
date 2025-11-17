# Controle Financeiro

Programa desktop de controle financeiro pessoal para Windows.

## 🚀 Como usar

### Instalando as dependências

```bash
npm install
```

### Executando o programa

```bash
npm start
```

### Gerando o instalador para Windows

```bash
npm run build
```

O instalador será criado na pasta `dist/`.

## 📋 Funcionalidades

- **Gestão de Salário e Receita**: Visualize seu salário e receita total calculada automaticamente
- **Contas Fixas**: Adicione contas mensais recorrentes (despesas ou receitas)
- **Faturas de Cartão**: Gerencie cartões de crédito com limite e compras parceladas
- **Contas Extras**: Adicione despesas/receitas pontuais ou parceladas
- **Marcação de Pagamento**: Marque itens como pagos com animação visual
- **Histórico Mensal**: Visualize o resumo financeiro dos últimos 12 meses
- **Sincronização com Calendário**: Usa o fuso horário do Rio de Janeiro
- **Persistência de Dados**: Todos os dados são salvos localmente

## 🎨 Design

- Interface minimalista com fundo branco e texto preto
- Animações suaves nos cards e botões
- Layout responsivo e profissional
- Cards com efeito hover

## 💾 Armazenamento

Os dados são salvos automaticamente em um arquivo JSON no diretório de dados do usuário do Electron.

## 📅 Renovação Mensal

O sistema detecta automaticamente a mudança de mês e:
- Salva o resumo do mês anterior no histórico
- Reseta o status de "pago" das contas fixas
- Atualiza parcelas de itens parcelados
- Remove itens únicos que foram pagos

## 🛠️ Tecnologias

- Electron (Desktop)
- HTML/CSS/JavaScript
- Node.js
