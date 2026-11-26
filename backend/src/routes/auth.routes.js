const express = require('express');
const { login, getMe } = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const { loginSchema } = require('../validators/auth.validator');

const router = express.Router();

// Public route - no auth needed
router.post('/login', validate(loginSchema), login);

// Protected route - requires JWT
router.get('/me', protect, getMe);

module.exports = router;