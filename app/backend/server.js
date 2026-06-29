const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.get('/', (req, res) => {
    res.json({ 
        message: 'Welcome to SovSwift API',
        endpoints: {
            health: '/api/health',
            user: '/api/user/:phone',
            send: 'POST /api/send',
            transactions: '/api/transactions'
        },
        status: 'running',
        version: '1.0.0'
    });
});
// Mock user data
const users = [
    { id: 1, name: 'Elvis Mogere', phone: '07XX XXX XXX', balance: 145230, sss_balance: 12450 }
];

const transactions = [];

// Health check
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'SovSwift API is running!', 
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// Get user
app.get('/api/user/:phone', (req, res) => {
    const user = users.find(u => u.phone === req.params.phone);
    if (user) {
        res.json({ success: true, data: user });
    } else {
        res.status(404).json({ success: false, message: 'User not found' });
    }
});

// Send payment
app.post('/api/send', (req, res) => {
    const { recipient, amount } = req.body;
    
    if (!recipient || !amount || amount < 1) {
        return res.status(400).json({ 
            success: false, 
            message: 'Invalid input. Please provide recipient and amount.' 
        });
    }

    const txId = 'TXN-' + Date.now().toString().slice(-8);
    const transaction = {
        id: txId,
        from: '0715 123 612',
        to: recipient,
        amount: parseFloat(amount),
        fee: (parseFloat(amount) * 0.005).toFixed(2),
        status: 'completed',
        timestamp: new Date().toISOString(),
        hash: '0x' + Math.random().toString(36).substring(2, 15)
    };
    
    transactions.push(transaction);
    
    res.json({
        success: true,
        message: 'Payment sent successfully!',
        data: transaction,
        note: '🚨 DEMO MODE: No real money is being transferred.'
    });
});

// Get transaction history
app.get('/api/transactions/:phone', (req, res) => {
    const userTxs = transactions.filter(t => 
        t.from === req.params.phone || t.to === req.params.phone
    );
    res.json({ success: true, data: userTxs });
});

// Get all transactions (for demo)
app.get('/api/transactions', (req, res) => {
    res.json({ success: true, data: transactions });
});

app.listen(port, () => {
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('✅ SovSwift API is LIVE!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`📍 Local:    http://localhost:${port}`);
    console.log(`📊 Health:   http://localhost:${port}/api/health`);
    console.log(`👤 User:     http://localhost:${port}/api/user/0715 123 612`);
    console.log(`💸 Send:     POST http://localhost:${port}/api/send`);
    console.log(`📋 TXs:      http://localhost:${port}/api/transactions`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🚨 REMINDER: This is a DEMO prototype.');
    console.log('   No real money is being transferred.');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
});
