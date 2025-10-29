const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const router = express.Router();

// Mock user data
let user = {
    id: 1,
    username: 'admin',
    password: '$2b$10$qqipcc1t0ntzxAIZYbbtKeT0TZIbLr591Mq.iHVWAJevIXc249cMO' // 'password123'
};

// Login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    if (username !== user.username) return res.status(400).json({ message: 'User not found' });

    const validPass = await bcrypt.compare(password, user.password);
    if (!validPass) return res.status(400).json({ message: 'Invalid password' });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
});

module.exports = router;
