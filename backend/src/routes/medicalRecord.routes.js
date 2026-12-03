const express = require('express');
const { getRecords ,createRecord } = require('../controllers/medicalRecord.controller');
const { protect , restrictTo} = require('../middleware/auth.middleware');
const router = express.Router();
router.use(protect);

router.route('/')
  .get(getRecords)
  .post(restrictTo('SUPER_ADMIN', 'ADMIN', 'DOCTOR'), createRecord); // <-- MUST BE HERE

module.exports = router;