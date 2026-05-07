const express = require('express');
const router = express.Router();
const { register, login, refreshToken, logout } = require('./user.controller');
const { verifyToken } = require('../../middlewares/auth.middleware');

router.post('/register', register);
router.post('/login', login);
router.post('/refresh-token', refreshToken);
router.post('/logout', verifyToken, logout);

module.exports = router;
