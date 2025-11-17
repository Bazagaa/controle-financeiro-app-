const { ipcRenderer } = require('electron');

// Estado da aplicação
let appState = {
    salary: 0,
    fixedBills: [],
    invoices: [],
    extraBills: [],
    history: []
};

let currentEditingItem = null;
let currentCategory = null;
let currentInvoice = null;

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    updateDateTime();
    setInterval(updateDateTime, 60000); // Atualiza a cada minuto
    checkMonthChange();
});

// Atualizar data e hora (Fuso horário do Rio de Janeiro)
function updateDateTime() {
    const now = new Date();
    const options = {
        timeZone: 'America/Sao_Paulo',
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    const dateStr = now.toLocaleDateString('pt-BR', options);
    document.getElementById('current-date').textContent = dateStr;
}

// Verificar mudança de mês
function checkMonthChange() {
    const lastCheck = localStorage.getItem('lastMonthCheck');
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    if (lastCheck) {
        const lastDate = new Date(lastCheck);
        if (lastDate.getMonth() !== currentMonth || lastDate.getFullYear() !== currentYear) {
            saveMonthToHistory();
            resetMonthlyItems();
        }
    }
    
    localStorage.setItem('lastMonthCheck', now.toISOString());
}

// Salvar mês no histórico
function saveMonthToHistory() {
    const now = new Date();
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    
    const monthHistory = {
        date: lastMonth.toISOString(),
        month: lastMonth.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }),
        salary: appState.salary,
        totalRevenue: calculateRevenue(),
        fixedBills: [...appState.fixedBills],
        invoices: [...appState.invoices],
        extraBills: [...appState.extraBills]
    };
    
    appState.history.unshift(monthHistory);
    
    // Manter apenas os últimos 12 meses
    if (appState.history.length > 12) {
        appState.history = appState.history.slice(0, 12);
    }
    
    saveData();
}

// Resetar itens mensais
function resetMonthlyItems() {
    // Resetar status de "pago" em contas fixas
    appState.fixedBills.forEach(bill => {
        bill.paid = false;
    });
    
    // Resetar faturas
    appState.invoices.forEach(invoice => {
        invoice.paid = false;
        if (invoice.items) {
            invoice.items.forEach(item => {
                if (item.installments && item.currentInstallment) {
                    item.currentInstallment++;
                    if (item.currentInstallment > item.totalInstallments) {
                        // Remover item completamente pago
                        invoice.items = invoice.items.filter(i => i.id !== item.id);
                    }
                }
            });
        }
    });
    
    // Remover contas extras pagas e atualizar parcelas
    appState.extraBills = appState.extraBills.filter(bill => {
        if (bill.paid && !bill.installments) {
            return false; // Remover itens únicos pagos
        }
        
        if (bill.installments && bill.currentInstallment) {
            bill.currentInstallment++;
            bill.paid = false;
            if (bill.currentInstallment > bill.totalInstallments) {
                return false; // Remover quando todas as parcelas forem pagas
            }
        }
        
        return true;
    });
    
    saveData();
    renderAll();
}

// Carregar dados
async function loadData() {
    try {
        const result = await ipcRenderer.invoke('load-data');
        if (result.success && result.data) {
            appState = result.data;
        }
        renderAll();
    } catch (error) {
        console.error('Erro ao carregar dados:', error);
    }
}

// Salvar dados
async function saveData() {
    try {
        await ipcRenderer.invoke('save-data', appState);
    } catch (error) {
        console.error('Erro ao salvar dados:', error);
    }
}

// Renderizar tudo
function renderAll() {
    renderSalary();
    renderRevenue();
    renderFixedBills();
    renderInvoices();
    renderExtraBills();
}

// Renderizar salário
function renderSalary() {
    document.getElementById('salary-display').textContent = formatCurrency(appState.salary);
}

// Calcular receita
function calculateRevenue() {
    let revenue = appState.salary;
    
    // Contas fixas
    appState.fixedBills.forEach(bill => {
        if (bill.type === 'income') {
            revenue += bill.value;
        } else {
            revenue -= bill.value;
        }
    });
    
    // Faturas
    appState.invoices.forEach(invoice => {
        revenue -= invoice.value;
    });
    
    // Contas extras
    appState.extraBills.forEach(bill => {
        const value = bill.installments ? bill.installmentValue : bill.value;
        if (bill.type === 'income') {
            revenue += value;
        } else {
            revenue -= value;
        }
    });
    
    return revenue;
}

// Renderizar receita
function renderRevenue() {
    const revenue = calculateRevenue();
    const revenueDisplay = document.getElementById('revenue-display');
    revenueDisplay.textContent = formatCurrency(revenue);
    revenueDisplay.style.color = revenue >= 0 ? '#2c3e50' : '#f44336';
}

// Renderizar contas fixas
function renderFixedBills() {
    const content = document.getElementById('fixed-bills-content');
    
    if (appState.fixedBills.length === 0) {
        content.innerHTML = '<div class="empty-state">Nenhuma conta fixa adicionada</div>';
        document.getElementById('fixed-total').textContent = 'R$ 0,00';
        return;
    }
    
    content.innerHTML = '';
    let total = 0;
    
    appState.fixedBills.forEach(bill => {
        total += bill.type === 'expense' ? bill.value : -bill.value;
        
        const itemDiv = document.createElement('div');
        itemDiv.className = `card-item ${bill.type} ${bill.paid ? 'paid' : ''}`;
        itemDiv.innerHTML = `
            <div class="item-header">
                <span class="item-description">${bill.description}</span>
                <span class="item-value ${bill.type}">
                    ${bill.type === 'income' ? '+' : '-'} ${formatCurrency(bill.value)}
                </span>
            </div>
            <div class="item-details">
                ${bill.type === 'income' ? 'Receita' : 'Despesa'} mensal
            </div>
            <div class="item-actions">
                ${!bill.paid ? `<button class="btn-small btn-paid" onclick="markAsPaid('fixed', '${bill.id}')">Marcar como Pago</button>` : '<span style="color: #4caf50; font-weight: 600;">✓ Pago</span>'}
                <button class="btn-small btn-edit" onclick="editItem('fixed', '${bill.id}')">Editar</button>
                <button class="btn-small btn-delete" onclick="deleteItem('fixed', '${bill.id}')">Excluir</button>
            </div>
        `;
        content.appendChild(itemDiv);
    });
    
    document.getElementById('fixed-total').textContent = formatCurrency(total);
}

// Renderizar faturas
function renderInvoices() {
    const content = document.getElementById('invoices-content');
    
    if (appState.invoices.length === 0) {
        content.innerHTML = '<div class="empty-state">Nenhuma fatura adicionada</div>';
        document.getElementById('invoice-total').textContent = 'R$ 0,00';
        return;
    }
    
    content.innerHTML = '';
    let total = 0;
    
    appState.invoices.forEach(invoice => {
        total += invoice.value;
        
        const itemDiv = document.createElement('div');
        itemDiv.className = `card-item expense ${invoice.paid ? 'paid' : ''}`;
        itemDiv.innerHTML = `
            <div class="item-header">
                <span class="item-description">${invoice.description}</span>
                <span class="item-value expense">- ${formatCurrency(invoice.value)}</span>
            </div>
            <div class="item-details">
                Limite: ${formatCurrency(invoice.limit)} | 
                Disponível: ${formatCurrency(invoice.limit - invoice.value)}
            </div>
            <div class="item-actions">
                ${!invoice.paid ? `<button class="btn-small btn-paid" onclick="markAsPaid('invoice', '${invoice.id}')">Marcar como Pago</button>` : '<span style="color: #4caf50; font-weight: 600;">✓ Pago</span>'}
                <button class="btn-small btn-details" onclick="manageInvoiceItems('${invoice.id}')">Gerenciar</button>
                <button class="btn-small btn-edit" onclick="editItem('invoice', '${invoice.id}')">Editar</button>
                <button class="btn-small btn-delete" onclick="deleteItem('invoice', '${invoice.id}')">Excluir</button>
            </div>
        `;
        content.appendChild(itemDiv);
    });
    
    document.getElementById('invoice-total').textContent = formatCurrency(total);
}

// Renderizar contas extras
function renderExtraBills() {
    const content = document.getElementById('extra-bills-content');
    
    if (appState.extraBills.length === 0) {
        content.innerHTML = '<div class="empty-state">Nenhuma conta extra adicionada</div>';
        document.getElementById('extra-total').textContent = 'R$ 0,00';
        return;
    }
    
    content.innerHTML = '';
    let total = 0;
    
    appState.extraBills.forEach(bill => {
        const value = bill.installments ? bill.installmentValue : bill.value;
        total += bill.type === 'expense' ? value : -value;
        
        const itemDiv = document.createElement('div');
        itemDiv.className = `card-item ${bill.type} ${bill.paid ? 'paid' : ''}`;
        
        let detailsText = bill.type === 'income' ? 'Receita' : 'Despesa';
        if (bill.installments) {
            detailsText += ` - Parcela ${bill.currentInstallment || 1}/${bill.totalInstallments}`;
        } else {
            detailsText += ' única';
        }
        
        itemDiv.innerHTML = `
            <div class="item-header">
                <span class="item-description">${bill.description}</span>
                <span class="item-value ${bill.type}">
                    ${bill.type === 'income' ? '+' : '-'} ${formatCurrency(value)}
                </span>
            </div>
            <div class="item-details">
                ${detailsText}
                ${bill.installments ? ` (Total: ${formatCurrency(bill.value)})` : ''}
            </div>
            <div class="item-actions">
                ${!bill.paid ? `<button class="btn-small btn-paid" onclick="markAsPaid('extra', '${bill.id}')">Marcar como Pago</button>` : '<span style="color: #4caf50; font-weight: 600;">✓ Pago</span>'}
                <button class="btn-small btn-edit" onclick="editItem('extra', '${bill.id}')">Editar</button>
                <button class="btn-small btn-delete" onclick="deleteItem('extra', '${bill.id}')">Excluir</button>
            </div>
        `;
        content.appendChild(itemDiv);
    });
    
    document.getElementById('extra-total').textContent = formatCurrency(total);
}

// Editar salário
function editSalary() {
    document.getElementById('salary-input').value = appState.salary;
    document.getElementById('salary-modal').style.display = 'block';
}

function saveSalary() {
    const value = parseFloat(document.getElementById('salary-input').value) || 0;
    appState.salary = value;
    saveData();
    renderAll();
    closeModal('salary-modal');
}

// Abrir modal para adicionar item
function openAddModal(category) {
    currentCategory = category;
    currentEditingItem = null;
    
    document.getElementById('modal-title').textContent = 'Adicionar Item';
    document.getElementById('item-description').value = '';
    document.getElementById('item-value').value = '';
    document.getElementById('item-type').value = 'expense';
    document.getElementById('has-installments').checked = false;
    document.getElementById('installments-count').value = '';
    document.getElementById('card-limit').value = '';
    
    // Mostrar/ocultar campos baseado na categoria
    document.getElementById('type-group').style.display = category === 'invoice' ? 'none' : 'block';
    document.getElementById('limit-group').classList.toggle('hidden', category !== 'invoice');
    document.getElementById('installments-group').style.display = category === 'extra' ? 'block' : 'none';
    document.getElementById('installments-details').classList.add('hidden');
    
    document.getElementById('item-modal').style.display = 'block';
}

// Checkbox de parcelas
document.addEventListener('DOMContentLoaded', () => {
    const checkbox = document.getElementById('has-installments');
    if (checkbox) {
        checkbox.addEventListener('change', (e) => {
            const detailsDiv = document.getElementById('installments-details');
            if (e.target.checked) {
                detailsDiv.classList.remove('hidden');
            } else {
                detailsDiv.classList.add('hidden');
            }
        });
    }
});

// Salvar item
function saveItem() {
    const description = document.getElementById('item-description').value.trim();
    const value = parseFloat(document.getElementById('item-value').value) || 0;
    
    if (!description || value <= 0) {
        alert('Por favor, preencha todos os campos corretamente.');
        return;
    }
    
    const item = {
        id: currentEditingItem ? currentEditingItem.id : generateId(),
        description,
        value,
        paid: false
    };
    
    if (currentCategory === 'fixed') {
        item.type = document.getElementById('item-type').value;
        
        if (currentEditingItem) {
            const index = appState.fixedBills.findIndex(b => b.id === currentEditingItem.id);
            appState.fixedBills[index] = { ...appState.fixedBills[index], ...item };
        } else {
            appState.fixedBills.push(item);
        }
    } else if (currentCategory === 'invoice') {
        item.limit = parseFloat(document.getElementById('card-limit').value) || 0;
        item.items = currentEditingItem ? currentEditingItem.items : [];
        
        if (currentEditingItem) {
            const index = appState.invoices.findIndex(i => i.id === currentEditingItem.id);
            appState.invoices[index] = { ...appState.invoices[index], ...item };
        } else {
            appState.invoices.push(item);
        }
    } else if (currentCategory === 'extra') {
        item.type = document.getElementById('item-type').value;
        
        const hasInstallments = document.getElementById('has-installments').checked;
        if (hasInstallments) {
            const totalInstallments = parseInt(document.getElementById('installments-count').value) || 1;
            item.installments = true;
            item.totalInstallments = totalInstallments;
            const paid = parseInt(document.getElementById('installments-paid').value) || 0;
            // currentInstallment representa a próxima parcela a pagar
            item.currentInstallment = Math.min(paid + 1, totalInstallments);
            if (paid >= totalInstallments) {
                item.paid = true;
            }
            item.installmentValue = value / totalInstallments;
        }
        
        if (currentEditingItem) {
            const index = appState.extraBills.findIndex(b => b.id === currentEditingItem.id);
            appState.extraBills[index] = { ...appState.extraBills[index], ...item };
        } else {
            appState.extraBills.push(item);
        }
    }
    
    saveData();
    renderAll();
    closeModal('item-modal');
}

// Editar item
function editItem(category, id) {
    currentCategory = category;
    
    let item;
    if (category === 'fixed') {
        item = appState.fixedBills.find(b => b.id === id);
    } else if (category === 'invoice') {
        item = appState.invoices.find(i => i.id === id);
    } else if (category === 'extra') {
        item = appState.extraBills.find(b => b.id === id);
    }
    
    if (!item) return;
    
    currentEditingItem = item;
    
    document.getElementById('modal-title').textContent = 'Editar Item';
    document.getElementById('item-description').value = item.description;
    document.getElementById('item-value').value = item.value;
    
    if (category !== 'invoice') {
        document.getElementById('item-type').value = item.type;
    }
    
    if (category === 'invoice') {
        document.getElementById('card-limit').value = item.limit;
    }
    
    if (category === 'extra' && item.installments) {
        document.getElementById('has-installments').checked = true;
        document.getElementById('installments-count').value = item.totalInstallments;
        document.getElementById('installments-details').classList.remove('hidden');
        // Mostrar quantas parcelas já foram pagas (currentInstallment - 1)
        const paid = (item.currentInstallment && item.currentInstallment > 0) ? (item.currentInstallment - 1) : 0;
        const paidInput = document.getElementById('installments-paid');
        if (paidInput) paidInput.value = paid;
    }
    
    document.getElementById('type-group').style.display = category === 'invoice' ? 'none' : 'block';
    document.getElementById('limit-group').classList.toggle('hidden', category !== 'invoice');
    document.getElementById('installments-group').style.display = category === 'extra' ? 'block' : 'none';
    
    document.getElementById('item-modal').style.display = 'block';
}

// Deletar item
function deleteItem(category, id) {
    if (!confirm('Tem certeza que deseja excluir este item?')) return;
    
    if (category === 'fixed') {
        appState.fixedBills = appState.fixedBills.filter(b => b.id !== id);
    } else if (category === 'invoice') {
        appState.invoices = appState.invoices.filter(i => i.id !== id);
    } else if (category === 'extra') {
        appState.extraBills = appState.extraBills.filter(b => b.id !== id);
    }
    
    saveData();
    renderAll();
}

// Marcar como pago
function markAsPaid(category, id) {
    let item;
    if (category === 'fixed') {
        item = appState.fixedBills.find(b => b.id === id);
    } else if (category === 'invoice') {
        item = appState.invoices.find(i => i.id === id);
    } else if (category === 'extra') {
        item = appState.extraBills.find(b => b.id === id);
    }
    
    if (!item) return;
    
    item.paid = true;
    
    // Adicionar classe de animação
    const itemElement = event.target.closest('.card-item');
    itemElement.classList.add('marking-paid');
    
    setTimeout(() => {
        saveData();
        renderAll();
    }, 500);
}

// Gerenciar itens da fatura
function manageInvoiceItems(invoiceId) {
    currentInvoice = appState.invoices.find(i => i.id === invoiceId);
    if (!currentInvoice) return;
    
    if (!currentInvoice.items) {
        currentInvoice.items = [];
    }
    
    document.getElementById('invoice-details-title').textContent = `Gerenciar: ${currentInvoice.description}`;
    renderInvoiceItems();
    document.getElementById('invoice-details-modal').style.display = 'block';
}

function renderInvoiceItems() {
    const container = document.getElementById('invoice-items-list');
    container.innerHTML = '';
    
    if (!currentInvoice.items || currentInvoice.items.length === 0) {
        container.innerHTML = '<div class="empty-state">Nenhuma compra adicionada</div>';
        return;
    }
    
    currentInvoice.items.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'invoice-item';
        
        let details = '';
        if (item.installments) {
            details = `Parcela ${item.currentInstallment || 1}/${item.totalInstallments}`;
        } else {
            details = 'Compra única';
        }
        
        itemDiv.innerHTML = `
            <div class="invoice-item-info">
                <strong>${item.description}</strong><br>
                <small>${details} - ${formatCurrency(item.value)}</small>
            </div>
            <div class="invoice-item-actions">
                <button class="btn-small btn-delete" onclick="deleteInvoiceItem('${item.id}')">Excluir</button>
            </div>
        `;
        container.appendChild(itemDiv);
    });
    
    updateInvoiceTotal();
}

function addInvoiceItem() {
    const description = prompt('Descrição da compra:');
    if (!description) return;
    
    const value = parseFloat(prompt('Valor:'));
    if (!value || value <= 0) return;
    
    const hasInstallments = confirm('É uma compra parcelada?');
    
    const item = {
        id: generateId(),
        description,
        value,
        installments: hasInstallments
    };
    
    if (hasInstallments) {
        const totalInstallments = parseInt(prompt('Número de parcelas:'));
        if (totalInstallments && totalInstallments > 0) {
            item.totalInstallments = totalInstallments;
            item.currentInstallment = 1;
        }
    }
    
    currentInvoice.items.push(item);
    updateInvoiceTotal();
    saveData();
    renderInvoiceItems();
    renderInvoices();
}

function deleteInvoiceItem(itemId) {
    if (!confirm('Remover este item da fatura?')) return;
    
    currentInvoice.items = currentInvoice.items.filter(i => i.id !== itemId);
    updateInvoiceTotal();
    saveData();
    renderInvoiceItems();
    renderInvoices();
}

function updateInvoiceTotal() {
    let total = 0;
    if (currentInvoice.items) {
        currentInvoice.items.forEach(item => {
            total += item.value;
        });
    }
    currentInvoice.value = total;
}

// Mostrar histórico
function showHistory() {
    const content = document.getElementById('history-content');
    
    if (appState.history.length === 0) {
        content.innerHTML = '<div class="empty-state">Nenhum histórico disponível</div>';
    } else {
        content.innerHTML = '';
        
        appState.history.forEach(month => {
            const monthDiv = document.createElement('div');
            monthDiv.className = 'history-month';
            
            monthDiv.innerHTML = `
                <h3>${month.month}</h3>
                <div class="history-item">
                    <span>Salário:</span>
                    <strong>${formatCurrency(month.salary)}</strong>
                </div>
                <div class="history-item">
                    <span>Receita Final:</span>
                    <strong style="color: ${month.totalRevenue >= 0 ? '#4caf50' : '#f44336'}">
                        ${formatCurrency(month.totalRevenue)}
                    </strong>
                </div>
                <div class="history-item">
                    <span>Contas Fixas:</span>
                    <span>${month.fixedBills.length} itens</span>
                </div>
                <div class="history-item">
                    <span>Faturas:</span>
                    <span>${month.invoices.length} cartões</span>
                </div>
                <div class="history-item">
                    <span>Contas Extras:</span>
                    <span>${month.extraBills.length} itens</span>
                </div>
            `;
            
            content.appendChild(monthDiv);
        });
    }
    
    document.getElementById('history-modal').style.display = 'block';
}

// Fechar modal
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Fechar modal ao clicar fora
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// Utilitários
function formatCurrency(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
