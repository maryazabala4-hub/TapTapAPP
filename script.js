// TapTap E-Wallet System JavaScript

// Dummy user accounts
const dummyAccounts = [
    { username: 'user', password: '1234', name: 'Juan Dela Cruz' },
    { username: 'admin', password: 'admin', name: 'Admin User' }
];

// Global state
let currentUser = null;
let balance = 1000.00;
let transactions = [];

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    loadFromLocalStorage();
    initializeEventListeners();
    showPage('loginPage');
});

// Load data from localStorage
function loadFromLocalStorage() {
    const savedBalance = localStorage.getItem('taptap_balance');
    const savedTransactions = localStorage.getItem('taptap_transactions');
    
    if (savedBalance) {
        balance = parseFloat(savedBalance);
    }
    
    if (savedTransactions) {
        transactions = JSON.parse(savedTransactions);
    }
}

// Save data to localStorage
function saveToLocalStorage() {
    localStorage.setItem('taptap_balance', balance.toString());
    localStorage.setItem('taptap_transactions', JSON.stringify(transactions));
}

// Initialize event listeners
function initializeEventListeners() {
    // Login form
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    
    // Dashboard buttons
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    document.getElementById('sendMoneyBtn').addEventListener('click', () => showPage('sendMoneyPage'));
    document.getElementById('cashInBtn').addEventListener('click', () => showPage('cashInPage'));
    document.getElementById('transactionHistoryBtn').addEventListener('click', () => showPage('transactionHistoryPage'));
    
    // Send Money
    document.getElementById('backFromSendBtn').addEventListener('click', () => showPage('dashboardPage'));
    document.getElementById('sendMoneyForm').addEventListener('submit', handleSendMoney);
    
    // Cash In
    document.getElementById('backFromCashInBtn').addEventListener('click', () => showPage('dashboardPage'));
    document.getElementById('cashInForm').addEventListener('submit', handleCashIn);
    
    // Transaction History
    document.getElementById('backFromHistoryBtn').addEventListener('click', () => showPage('dashboardPage'));
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    const account = dummyAccounts.find(acc => acc.username === username && acc.password === password);
    
    if (account) {
        currentUser = account;
        document.getElementById('userName').textContent = account.name;
        updateBalanceDisplay();
        showPage('dashboardPage');
        showMessage('Login successful! Welcome to TapTap.', 'success');
    } else {
        showMessage('Invalid username or password. Please try again.', 'error');
    }
}

// Handle logout
function handleLogout() {
    currentUser = null;
    document.getElementById('loginForm').reset();
    showPage('loginPage');
    showMessage('You have been logged out successfully.', 'success');
}

// Handle send money
function handleSendMoney(e) {
    e.preventDefault();
    
    const receiverName = document.getElementById('receiverName').value;
    const amount = parseFloat(document.getElementById('sendAmount').value);
    
    if (amount > balance) {
        showMessage('Insufficient balance! Please enter a smaller amount.', 'error');
        return;
    }
    
    if (amount <= 0) {
        showMessage('Please enter a valid amount.', 'error');
        return;
    }
    
    // Deduct from balance
    balance -= amount;
    
    // Add transaction
    const transaction = {
        id: Date.now(),
        type: 'send',
        amount: amount,
        receiver: receiverName,
        date: new Date().toISOString(),
        description: `Sent to ${receiverName}`
    };
    
    transactions.unshift(transaction);
    
    // Save and update UI
    saveToLocalStorage();
    updateBalanceDisplay();
    
    // Reset form and go back to dashboard
    document.getElementById('sendMoneyForm').reset();
    showPage('dashboardPage');
    showMessage(`Successfully sent ₱${amount.toFixed(2)} to ${receiverName}!`, 'success');
}

// Handle cash in
function handleCashIn(e) {
    e.preventDefault();
    
    const amount = parseFloat(document.getElementById('cashInAmount').value);
    
    if (amount <= 0) {
        showMessage('Please enter a valid amount.', 'error');
        return;
    }
    
    // Add to balance
    balance += amount;
    
    // Add transaction
    const transaction = {
        id: Date.now(),
        type: 'cashin',
        amount: amount,
        date: new Date().toISOString(),
        description: 'Cash In'
    };
    
    transactions.unshift(transaction);
    
    // Save and update UI
    saveToLocalStorage();
    updateBalanceDisplay();
    
    // Reset form and go back to dashboard
    document.getElementById('cashInForm').reset();
    showPage('dashboardPage');
    showMessage(`Successfully cashed in ₱${amount.toFixed(2)}!`, 'success');
}

// Update balance display
function updateBalanceDisplay() {
    document.getElementById('balance').textContent = balance.toFixed(2);
    document.getElementById('sendBalance').textContent = balance.toFixed(2);
    document.getElementById('cashInBalance').textContent = balance.toFixed(2);
}

// Show transaction history
function showTransactionHistory() {
    const transactionList = document.getElementById('transactionList');
    const noTransactions = document.getElementById('noTransactions');
    
    if (transactions.length === 0) {
        transactionList.style.display = 'none';
        noTransactions.style.display = 'block';
    } else {
        transactionList.style.display = 'block';
        noTransactions.style.display = 'none';
        
        transactionList.innerHTML = transactions.map(transaction => {
            const date = new Date(transaction.date);
            const formattedDate = date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            
            const typeClass = transaction.type;
            const typeText = transaction.type === 'send' ? 'Send' : 'Cash In';
            const amountPrefix = transaction.type === 'send' ? '-' : '+';
            
            return `
                <div class="transaction-item">
                    <div class="transaction-header">
                        <span class="transaction-type ${typeClass}">${typeText}</span>
                        <span class="transaction-amount ${typeClass}">${amountPrefix}₱${transaction.amount.toFixed(2)}</span>
                    </div>
                    <div class="transaction-details">
                        ${transaction.description}
                    </div>
                    <div class="transaction-date">
                        ${formattedDate}
                    </div>
                </div>
            `;
        }).join('');
    }
}

// Show page
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    document.getElementById(pageId).classList.add('active');
    
    // Update transaction history if showing that page
    if (pageId === 'transactionHistoryPage') {
        showTransactionHistory();
    }
}

// Show message
function showMessage(text, type) {
    // Remove any existing messages
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const message = document.createElement('div');
    message.className = `message ${type}`;
    message.textContent = text;
    
    // Insert at the top of the active page
    const activePage = document.querySelector('.page.active');
    const container = activePage.querySelector('.container');
    container.insertBefore(message, container.firstChild);
    
    // Remove message after 3 seconds
    setTimeout(() => {
        if (message.parentNode) {
            message.remove();
        }
    }, 3000);
}

// Utility function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP'
    }).format(amount);
}
