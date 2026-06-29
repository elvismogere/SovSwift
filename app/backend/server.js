const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Mock user data (demo only)
const users = [
    { id: 1, name: 'Elvis Mogere', phone: '07XX XXX XXX', balance: 145230, sss_balance: 12450 }
];

// Mock transactions log
const transactions = [];

// ROOT ROUTE - Welcome message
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

// HEALTH CHECK
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'SovSwift API is running!', 
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// GET USER DETAILS
app.get('/api/user/:phone', (req, res) => {
    const user = users.find(u => u.phone === req.params.phone);
    if (user) {
        res.json({ success: true, data: user });
    } else {
        res.status(404).json({ success: false, message: 'User not found' });
    }
});

// SEND PAYMENT (DEMO ONLY - no real money)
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
        from: '07XX XXX XXX',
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
        message: 'Payment sent successfully! (DEMO)',
        data: transaction,
        note: '🚨 DEMO MODE: No real money is being transferred.'
    });
});

// GET ALL TRANSACTIONS
app.get('/api/transactions', (req, res) => {
    res.json({ success: true, data: transactions });
});

// START THE SERVER
app.listen(port, () => {
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('✅ SovSwift API is LIVE!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`📍 Local:    http://localhost:${port}`);
    console.log(`📊 Health:   http://localhost:${port}/api/health`);
    console.log(`👤 User:     http://localhost:${port}/api/user/07XX%20XXX%20XXX`);
    console.log(`💸 Send:     POST http://localhost:${port}/api/send`);
    console.log(`📋 TXs:      http://localhost:${port}/api/transactions`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🚨 REMINDER: This is a DEMO prototype.');
    console.log('   No real money is being transferred.');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
});
