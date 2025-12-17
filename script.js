const app = {
    orders: [],

    init() {
        this.loadOrders();
        this.populateDatalists();
        this.setupEventListeners();

        // Default init
        this.setDefaults('kirim');
        this.setDefaults('chiqim');
    },

    setDefaults(type) {
        const dateInput = document.getElementById(type + 'Date');
        if (dateInput) dateInput.valueAsDate = new Date();

        const numInput = document.getElementById(type + 'Num');
        if (numInput) numInput.value = this.getNextOrderNumber(type);

        // Auto-fill defaults based on user request rules
        if (type === 'kirim') {
            document.getElementById('kirimDebit').value = '5010';
        } else {
            document.getElementById('chiqimCredit').value = '5010';
        }
    },

    populateDatalists() {
        if (typeof chartOfAccounts === 'undefined') return;

        const options = chartOfAccounts.map(acc =>
            `<option value="${acc.code}">${acc.code} - ${acc.name}</option>`
        ).join('');

        // Uses the same list for both fields, but user knows 
        // to put 5010 in Debit for Receipt, and 5010 in Credit for Payment
        document.getElementById('debitAccountList').innerHTML = options;
        document.getElementById('creditAccountList').innerHTML = options;
    },

    setupEventListeners() {
        // Amount to Words Converter & Receipt Sync
        ['kirim', 'chiqim'].forEach(type => {
            document.getElementById(type + 'Amount').addEventListener('input', (e) => {
                const val = parseFloat(e.target.value);
                if (!isNaN(val)) {
                    document.getElementById(type + 'AmountWords').value = this.convertNumberToWords(val);
                }
                if (type === 'kirim') this.updateReceiptPreview();
            });

            document.getElementById(type + 'Form').addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveOrder(type);
            });
        });

        // Receipt Sync only for Kirim
        const kirimFields = ['kirimNum', 'kirimDate', 'kirimFrom', 'kirimBasis'];
        kirimFields.forEach(id => {
            document.getElementById(id).addEventListener('input', () => this.updateReceiptPreview());
        });
    },

    updateReceiptPreview() {
        // Only KO-1 has a receipt part on the same page
        document.getElementById('r_img_num').textContent = document.getElementById('kirimNum').value;
        const d = document.getElementById('kirimDate').value;
        document.getElementById('r_img_date').textContent = d ? new Date(d).toLocaleDateString('uz-UZ') : '___';
        document.getElementById('r_img_from').textContent = document.getElementById('kirimFrom').value;
        document.getElementById('r_img_basis').textContent = document.getElementById('kirimBasis').value;
        document.getElementById('r_img_words').textContent = document.getElementById('kirimAmountWords').value;
    },

    switchTab(tabName) {
        document.getElementById('kirimSection').style.display = 'none';
        document.getElementById('chiqimSection').style.display = 'none';
        document.getElementById('historySection').style.display = 'none';

        if (tabName === 'kirim') document.getElementById('kirimSection').style.display = 'block';
        if (tabName === 'chiqim') document.getElementById('chiqimSection').style.display = 'block';
        if (tabName === 'history') {
            document.getElementById('historySection').style.display = 'block';
            this.renderHistory();
        }

        // Update Nav Class
        const buttons = document.querySelectorAll('.nav-btn');
        buttons.forEach((btn, i) => {
            btn.classList.remove('active');
            if (
                (tabName === 'kirim' && i === 0) ||
                (tabName === 'chiqim' && i === 1) ||
                (tabName === 'history' && i === 2)
            ) {
                btn.classList.add('active');
            }
        });
    },

    saveOrder(type) {
        const order = {
            id: Date.now(),
            type: type, // 'kirim' or 'chiqim'
            number: document.getElementById(type + 'Num').value,
            date: document.getElementById(type + 'Date').value,
            debit: document.getElementById(type + 'Debit').value,
            credit: document.getElementById(type + 'Credit').value,
            amount: document.getElementById(type + 'Amount').value,
            target: document.getElementById(type + 'Target').value,
            person: type === 'kirim' ? document.getElementById('kirimFrom').value : document.getElementById('chiqimTo').value,
            basis: document.getElementById(type + 'Basis').value,
            attachment: document.getElementById(type + 'Attachment').value
        };

        this.orders.push(order);
        this.saveToStorage();
        alert('Hujjat saqlandi!');

        this.clearForm(type);
        this.setDefaults(type);
    },

    saveToStorage() {
        localStorage.setItem('kassa_edu_orders', JSON.stringify(this.orders));
    },

    loadOrders() {
        const stored = localStorage.getItem('kassa_edu_orders');
        if (stored) this.orders = JSON.parse(stored);
    },

    getNextOrderNumber(type) {
        const typeOrders = this.orders.filter(o => o.type === type);
        if (typeOrders.length === 0) return 1;
        // Find max number logic could be better, but simple increment works for now
        return typeOrders.length + 1;
    },

    renderHistory() {
        const tbody = document.getElementById('historyTableBody');
        tbody.innerHTML = this.orders.map(o => `
            <tr>
                <td><span class="badge ${o.type}">${o.type === 'kirim' ? 'KO-1' : 'KO-2'}</span></td>
                <td>${o.number}</td>
                <td>${o.date}</td>
                <td>${o.person}</td>
                <td>${o.debit}</td>
                <td>${o.credit}</td>
                <td>${parseFloat(o.amount).toLocaleString()}</td>
                <td>
                    <button class="btn-sm btn-danger" onclick="app.deleteOrder(${o.id})">🗑️</button>
                </td>
            </tr>
        `).join('');
    },

    deleteOrder(id) {
        if (confirm("O'chirilsinmi?")) {
            this.orders = this.orders.filter(o => o.id !== id);
            this.saveToStorage();
            this.renderHistory();
        }
    },

    clearForm(type) {
        document.getElementById(type + 'Form').reset();
        document.getElementById(type + 'AmountWords').value = '';
        this.setDefaults(type); // Restore defaults like date and account 5010
        if (type === 'kirim') this.updateReceiptPreview();
    },

    convertNumberToWords(amount) {
        // Simplified converter
        return new Intl.NumberFormat('uz-UZ').format(amount) + " so'm";
    }
};

document.addEventListener('DOMContentLoaded', () => app.init());
