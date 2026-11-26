const express = require('express');
const { createLabRequest, updateLabResult, getLabRequests } = require('../controllers/laboratory.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.route('/requests')
  .get(getLabRequests)
  .post(restrictTo('SUPER_ADMIN', 'ADMIN', 'DOCTOR'), createLabRequest);

router.put('/requests/:id', restrictTo('SUPER_ADMIN', 'ADMIN', 'LAB_TECHNICIAN'), updateLabResult);

module.exports = router;