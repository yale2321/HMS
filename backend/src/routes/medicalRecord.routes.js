const express = require('express');
const { getRecords } = require('../controllers/medicalRecord.controller');
const { protect } = require('../middleware/auth.middleware');
const router = express.Router();
router.use(protect);
router.get('/', getRecords);
module.exports = router;