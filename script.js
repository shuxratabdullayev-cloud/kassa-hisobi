// Tizim obyekti
const app = {
    // Holat
    orders: [],

    // Boshlash
    init() {
        this.loadOrders();
        this.populateDatalists();
        this.setupEventListeners();

        // Default values
        document.getElementById('orderDate').valueAsDate = new Date();
        document.getElementById('orderNumber').value = this.getNextOrderNumber();
        document.getElementById('debitInput').value = '5010'; // Default Kassa
    },

    // Schyotlarni yuklash (datalist)
    populateDatalists() {
        if (typeof chartOfAccounts === 'undefined') return;

        const createOptions = () => chartOfAccounts.map(acc =>
            `<option value="${acc.code}">${acc.code} - ${acc.name}</option>`
        ).join('');

        const options = createOptions();

        document.getElementById('debitList').innerHTML = options;
        document.getElementById('creditList').innerHTML = options;
    },

    // Event Listenerlar
    setupEventListeners() {
        // Summani so'z bilan yozish
        document.getElementById('amount').addEventListener('input', (e) => {
            const val = parseFloat(e.target.value);
            if (!isNaN(val)) {
                document.getElementById('amountInWords').value = this.convertNumberToWords(val);
                this.updateReceiptPreview();
            }
        });

        // Formani kvitansiyaga ko'chirish
        const syncFields = ['orderNumber', 'orderDate', 'receivedFrom', 'basis'];
        syncFields.forEach(id => {
            document.getElementById(id).addEventListener('input', () => this.updateReceiptPreview());
        });

        // Form submit
        document.getElementById('orderForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveOrder();
        });
    },

    // Kvitansiyani yangilash
    updateReceiptPreview() {
        document.getElementById('receiptOrderNum').textContent = document.getElementById('orderNumber').value;
        const dateVal = document.getElementById('orderDate').value;
        document.getElementById('receiptDate').textContent = dateVal ? new Date(dateVal).toLocaleDateString('uz-UZ') : '___';
        document.getElementById('receiptReceivedFrom').textContent = document.getElementById('receivedFrom').value;
        document.getElementById('receiptBasis').textContent = document.getElementById('basis').value;
        document.getElementById('receiptAmountWords').textContent = document.getElementById('amountInWords').value;
    },

    // Orderni saqlash
    saveOrder() {
        const order = {
            id: Date.now(),
            number: document.getElementById('orderNumber').value,
            date: document.getElementById('orderDate').value,
            organization: document.getElementById('organizationName').value,
            debit: document.getElementById('debitInput').value,
            credit: document.getElementById('creditInput').value,
            amount: document.getElementById('amount').value,
            targetCode: document.getElementById('targetCode').value,
            receivedFrom: document.getElementById('receivedFrom').value,
            basis: document.getElementById('basis').value,
            attachment: document.getElementById('attachment').value
        };

        this.orders.push(order);
        this.saveToStorage();
        alert('Order muvaffaqiyatli saqlandi!');

        // Yangi orderga o'tish
        this.clearForm();
        document.getElementById('orderNumber').value = this.getNextOrderNumber();
        this.showHistory(); // Tarixni yangilash uchun
        this.showNewOrder(); // Qaytish
    },

    // LocalStorage
    saveToStorage() {
        localStorage.setItem('ko1_orders', JSON.stringify(this.orders));
    },

    loadOrders() {
        const stored = localStorage.getItem('ko1_orders');
        if (stored) {
            this.orders = JSON.parse(stored);
        }
    },

    getNextOrderNumber() {
        if (this.orders.length === 0) return 1;
        const lastOrder = this.orders[this.orders.length - 1];
        return parseInt(lastOrder.number) + 1;
    },

    // Navigatsiya
    showNewOrder() {
        document.getElementById('newOrderSection').style.display = 'block';
        document.getElementById('historySection').style.display = 'none';
        this.updateActiveNav(0);
    },

    showHistory() {
        document.getElementById('newOrderSection').style.display = 'none';
        document.getElementById('historySection').style.display = 'block';
        this.renderHistoryTable();
        this.updateActiveNav(1);
    },

    updateActiveNav(index) {
        document.querySelectorAll('.nav-btn').forEach((btn, i) => {
            i === index ? btn.classList.add('active') : btn.classList.remove('active');
        });
    },

    clearForm() {
        document.getElementById('orderForm').reset();
        document.getElementById('orderDate').valueAsDate = new Date();
        document.getElementById('amountInWords').value = '';
        this.updateReceiptPreview();
    },

    renderHistoryTable() {
        const tbody = document.getElementById('historyTableBody');
        tbody.innerHTML = this.orders.map((order, i) => `
            <tr>
                <td>${order.number}</td>
                <td>${order.date}</td>
                <td>${order.receivedFrom}</td>
                <td>${order.debit}</td>
                <td>${order.credit}</td>
                <td>${parseFloat(order.amount).toLocaleString()} so'm</td>
                <td>
                    <button class="btn-primary" style="padding: 2px 8px; font-size: 12px;" onclick="app.loadOrder(${order.id})">👁️</button>
                    <button class="btn-primary" style="background: #dc2626; padding: 2px 8px; font-size: 12px;" onclick="app.deleteOrder(${order.id})">🗑️</button>
                </td>
            </tr>
        `).join('');
    },

    deleteOrder(id) {
        if (confirm('Rostdan ham o\'chirmoqchimisiz?')) {
            this.orders = this.orders.filter(o => o.id !== id);
            this.saveToStorage();
            this.renderHistoryTable();
        }
    },

    loadOrder(id) {
        const order = this.orders.find(o => o.id === id);
        if (order) {
            document.getElementById('orderNumber').value = order.number;
            document.getElementById('orderDate').value = order.date;
            document.getElementById('organizationName').value = order.organization;
            document.getElementById('debitInput').value = order.debit;
            document.getElementById('creditInput').value = order.credit;
            document.getElementById('amount').value = order.amount;
            document.getElementById('targetCode').value = order.targetCode;
            document.getElementById('receivedFrom').value = order.receivedFrom;
            document.getElementById('basis').value = order.basis;
            document.getElementById('attachment').value = order.attachment;

            // Trigger events
            document.getElementById('amount').dispatchEvent(new Event('input'));
            this.updateReceiptPreview();
            this.showNewOrder();
        }
    },

    // Yordamchi: Raqamni so'zga aylantirish (Soddalashtirilgan)
    convertNumberToWords(amount) {
        // Bu yerda to'liq konvertatsiya logikasi bo'lishi kerak
        // Hozirshunchaki "so'm" ni qo'shib qaytaramiz
        // Haqiqiy loyihada maxsus kutubxona ishlatiladi
        return new Intl.NumberFormat('uz-UZ').format(amount) + " so'm";
    }
};

// Ilovani ishga tushirish
document.addEventListener('DOMContentLoaded', () => app.init());
