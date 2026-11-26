const express = require('express');
const { getMedicines, createMedicine, dispensePrescription } = require('../controllers/pharmacy.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.route('/medicines')
  .get(getMedicines)
  .post(restrictTo('SUPER_ADMIN', 'ADMIN', 'PHARMACIST'), createMedicine);

router.post('/dispense', restrictTo('SUPER_ADMIN', 'ADMIN', 'PHARMACIST'), dispensePrescription);

module.exports = router;