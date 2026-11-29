const express = require('express');
const { getInventory } = require('../controllers/inventory.controller');
const { protect } = require('../middleware/auth.middleware');
const router = express.Router();
router.use(protect);
router.get('/', getInventory);
module.exports = router;