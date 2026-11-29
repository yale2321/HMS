const express = require('express');
const { getDoctors, createDoctor } = require('../controllers/doctor.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');
const router = express.Router();

router.use(protect);

router.route('/')
  .get(getDoctors)
  .post(restrictTo('SUPER_ADMIN', 'ADMIN'), createDoctor);

module.exports = router;