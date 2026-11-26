const express = require('express');
const { admitPatient, dischargePatient, getAdmissions } = require('../controllers/ipd.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.route('/admissions')
  .get(getAdmissions)
  .post(restrictTo('SUPER_ADMIN', 'ADMIN', 'DOCTOR', 'RECEPTIONIST'), admitPatient);

router.put('/admissions/:id/discharge', restrictTo('SUPER_ADMIN', 'ADMIN', 'DOCTOR'), dischargePatient);

module.exports = router;