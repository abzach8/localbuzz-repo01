"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
// Placeholder auth routes
router.post('/register', (req, res) => {
    res.json({ message: 'Register endpoint - to be implemented' });
});
router.post('/login', (req, res) => {
    res.json({ message: 'Login endpoint - to be implemented' });
});
router.post('/logout', (req, res) => {
    res.json({ message: 'Logout endpoint - to be implemented' });
});
exports.default = router;
