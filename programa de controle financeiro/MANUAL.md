# 📱 Manual de Uso - Controle Financeiro

## 🎯 Visão Geral

Este programa foi desenvolvido para ajudá-lo a gerenciar suas finanças pessoais de forma simples e eficiente.

## 🚀 Como Iniciar

1. Abra o PowerShell ou Terminal
2. Navegue até a pasta do programa
3. Execute: `npm start`

Para criar um instalador Windows: `npm run build`

## 💡 Como Usar

### 1️⃣ Configurando o Salário

- Clique no botão **"Editar"** abaixo do campo "SALÁRIO"
- Digite o valor do seu salário mensal
- Clique em **"Salvar"**

### 2️⃣ Adicionando Contas Fixas

**Contas fixas** são despesas ou receitas que se repetem todo mês (aluguel, luz, água, salário extra, etc.)

1. No card **"Contas Fixas"**, clique em **"+ Adicionar"**
2. Preencha:
   - **Descrição**: Nome da conta (ex: "Aluguel")
   - **Valor**: Quanto você paga ou recebe
   - **Tipo**: Escolha "Pagar (Despesa)" ou "Receber (Receita)"
3. Clique em **"Salvar"**

**Ações disponíveis:**
- ✅ **Marcar como Pago**: Indica que você já pagou/recebeu
- ✏️ **Editar**: Alterar informações
- 🗑️ **Excluir**: Remover a conta

### 3️⃣ Gerenciando Faturas de Cartão

**Faturas** são seus cartões de crédito onde você pode gerenciar compras e parcelas.

1. No card **"Faturas"**, clique em **"+ Adicionar"**
2. Preencha:
   - **Descrição**: Nome do cartão (ex: "Nubank", "Itaú")
   - **Valor**: Valor atual da fatura
   - **Limite do Cartão**: Limite total do cartão
3. Clique em **"Salvar"**

**Para adicionar compras na fatura:**
1. Clique em **"Gerenciar"** no cartão desejado
2. Clique em **"+ Adicionar Compra/Parcela"**
3. Informe a descrição, valor e se é parcelado
4. Se for parcelado, informe o número de parcelas

O sistema calculará automaticamente o total da fatura!

### 4️⃣ Adicionando Contas Extras

**Contas extras** são despesas ou receitas pontuais ou parceladas (compra de eletrodoméstico, freelance, etc.)

1. No card **"Contas Extras"**, clique em **"+ Adicionar"**
2. Preencha:
   - **Descrição**: Nome do item
   - **Valor**: Valor total (se parcelado) ou único
   - **Tipo**: "Pagar (Despesa)" ou "Receber (Receita)"
   - **Parcelado**: Marque se for parcelado e informe quantas parcelas
3. Clique em **"Salvar"**

Se for parcelado, o sistema mostrará automaticamente qual parcela você está pagando este mês!

### 5️⃣ Entendendo a Receita

O campo **"RECEITA"** (grande no topo) mostra automaticamente:

**Receita = Salário + Receitas - Despesas**

- 🟢 **Verde**: Você tem saldo positivo
- 🔴 **Vermelho**: Você está no negativo

A receita é calculada automaticamente considerando:
- Seu salário
- Todas as contas fixas (+ receitas, - despesas)
- Todas as faturas (sempre subtraem)
- Todas as contas extras (+ receitas, - despesas)

### 6️⃣ Marcando como Pago

Quando você pagar alguma conta:

1. Clique em **"Marcar como Pago"**
2. Verá uma animação confirmando
3. O item ficará com aparência diferente (esmaecido e com ✓ verde)

### 7️⃣ Histórico Mensal

- Clique no botão **"Histórico"** no topo da página
- Veja o resumo financeiro dos últimos 12 meses
- Cada mês mostra:
  - Salário do mês
  - Receita final
  - Quantas contas você tinha em cada categoria

### 📅 Renovação Automática Mensal

**No primeiro dia de cada mês**, o sistema automaticamente:

✅ Salva o mês anterior no histórico  
✅ Reseta todas as marcações de "pago"  
✅ Avança as parcelas dos itens parcelados  
✅ Remove itens únicos que foram pagos  

**Você não precisa fazer nada!** O sistema usa o calendário do Rio de Janeiro.

## 🎨 Recursos Visuais

- **Cards Interativos**: Passe o mouse sobre os cards para ver animações
- **Botões com Hover**: Todos os botões têm efeito ao passar o mouse
- **Cores Intuitivas**:
  - 🟢 Verde = Receitas/Pagamentos confirmados
  - 🔴 Vermelho = Despesas
  - ⚫ Preto = Ações principais

## 💾 Seus Dados

Todos os dados são salvos **automaticamente** e **localmente** no seu computador. Nada é enviado para a internet.

Seus dados ficam em: `%AppData%/Roaming/controle-financeiro/financial-data.json`

## ⚙️ Dicas de Uso

1. **Configure o salário primeiro** antes de adicionar outras contas
2. **Use as contas fixas** para despesas mensais recorrentes
3. **Use as faturas** para gerenciar cartões de crédito
4. **Use as contas extras** para despesas pontuais ou temporárias
5. **Marque tudo como pago** conforme for quitando as contas
6. **Consulte o histórico** para acompanhar sua evolução financeira

## 🆘 Problemas Comuns

**O programa não abre?**
- Certifique-se de que executou `npm install` primeiro
- Tente executar `npm start` novamente

**Os dados sumiram?**
- Verifique se não mudou o mês (o sistema limpa itens pagos automaticamente)
- Consulte o histórico para ver os meses anteriores

**A receita está errada?**
- Verifique se configurou corretamente o tipo (Pagar/Receber) de cada item
- Lembre-se: Faturas sempre subtraem da receita

## 📦 Criando o Instalador

Para criar um instalador Windows:

```bash
npm run build
```

O instalador será criado na pasta `dist/` e você poderá instalá-lo em qualquer computador Windows!

---

**Desenvolvido com ❤️ para facilitar seu controle financeiro!**
