const express = require('express');
const { createInvoice, processPayment, getInvoices } = require('../controllers/billing.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.route('/invoices')
  .get(getInvoices)
  .post(restrictTo('SUPER_ADMIN', 'ADMIN', 'ACCOUNTANT', 'RECEPTIONIST'), createInvoice);

router.post('/payments', restrictTo('SUPER_ADMIN', 'ADMIN', 'ACCOUNTANT'), processPayment);

module.exports = router;