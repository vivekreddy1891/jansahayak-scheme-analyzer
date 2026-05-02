require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const os = require('os');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const app = express();
app.use(cors());
app.use(express.json());

// Serve frontend static files
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Root route — serve login page as the entry point
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'login.html'));
});

// ========== MONGODB CONNECTION ==========
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB Atlas'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// ========== USER SCHEMA ==========
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// ========== LOAD SCHEMES ==========
const schemesPath = path.join(__dirname, 'schemes.json');
const schemes = JSON.parse(fs.readFileSync(schemesPath, 'utf-8'));

// POST /getSchemes - Filter schemes based on user data
app.post('/getSchemes', (req, res) => {
    const user = req.body;
    const userState = (user.state || '').toLowerCase().trim();
    const userIncome = parseInt(user.income) || 0;
    const userAge = parseInt(user.age) || 0;
    const userGender = (user.gender || '').toLowerCase();
    const isFarmer = user.farmer === 'yes';
    const isStudent = user.student === 'yes';
    const isBusiness = user.business === 'yes';

    let filtered = schemes.filter(s => {
        // State filter: if scheme is state-specific, match user's state (case-insensitive)
        if (s.type !== 'Central') {
            if (s.type.toLowerCase() !== userState) return false;
        }

        // Income filter
        if (s.income) {
            let incomeLimit = parseInt(s.income.replace(/[^0-9]/g, ''));
            if (s.income.startsWith('<') && userIncome > incomeLimit) return false;
        }

        // Farmer schemes — only show to farmers
        if (s.category === 'Farmers' && !isFarmer) return false;

        // Education schemes — only show to students
        if (s.category === 'Education' && !isStudent) return false;

        // Business/Startup/Entrepreneur schemes — only show to business owners
        if ((s.category === 'Business' || s.category === 'Startup' || s.category === 'Entrepreneur') && !isBusiness) return false;

        // Women schemes — only show to females
        if (s.category === 'Women' && userGender !== 'female') return false;

        // Youth schemes — only show to people aged 15-40
        if (s.category === 'Youth' && (userAge < 15 || userAge > 40)) return false;

        // Pension schemes — only show to people aged 40+
        if (s.category === 'Pension' && userAge < 40) return false;

        return true;
    });

    res.json(filtered);
});

// ========== POST /signup ==========
app.post('/signup', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }

    try {
        const existing = await User.findOne({ email: email.toLowerCase().trim() });
        if (existing) {
            return res.status(409).json({ error: 'An account with this email already exists' });
        }

        const hashed = await bcrypt.hash(password, 10);
        await User.create({ email: email.toLowerCase().trim(), password: hashed });

        res.json({ success: true, message: 'Account created successfully' });
    } catch (err) {
        console.error('Signup error:', err);
        res.status(500).json({ error: 'Server error. Please try again.' });
    }
});

// ========== POST /login ==========
app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }

    try {
        const user = await User.findOne({ email: email.toLowerCase().trim() });
        if (!user) {
            return res.status(404).json({ error: 'No account found with this email. Please sign up first.' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Incorrect password' });
        }

        res.json({ success: true, email: user.email });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ error: 'Server error. Please try again.' });
    }
});

// ========== START SERVER ==========
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
    const interfaces = os.networkInterfaces();
    let lanIP = '127.0.0.1';
    for (const iface of Object.values(interfaces)) {
        for (const alias of iface) {
            if (alias.family === 'IPv4' && !alias.internal) {
                lanIP = alias.address;
                break;
            }
        }
        if (lanIP !== '127.0.0.1') break;
    }
    console.log(`✅ Server running on http://127.0.0.1:${PORT}`);
    console.log(`🌐 On your phone/network: http://${lanIP}:${PORT}`);
    console.log(`📋 ${schemes.length} schemes loaded`);
});