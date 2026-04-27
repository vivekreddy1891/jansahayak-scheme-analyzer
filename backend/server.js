const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Load schemes from JSON
const schemesPath = path.join(__dirname, 'schemes.json');
const schemes = JSON.parse(fs.readFileSync(schemesPath, 'utf-8'));

// POST /getSchemes - Filter schemes based on user data
app.post('/getSchemes', (req, res) => {
    const user = req.body;

    let filtered = schemes.filter(s => {
        // State filter: if scheme is state-specific, match user's state
        if (s.type !== "Central" && s.type !== user.state) return false;

        // Income filter
        if (s.income) {
            let incomeLimit = parseInt(s.income.replace(/[^0-9]/g, ''));
            if (s.income.startsWith('<') && user.income > incomeLimit) return false;
        }

        // Farmer schemes
        if (s.category === "Farmers" && user.farmer !== "yes") return false;

        return true;
    });

    res.json(filtered);
});

app.listen(5001, () => {
    console.log(`✅ Server running on http://127.0.0.1:5001`);
    console.log(`📋 ${schemes.length} schemes loaded`);
});