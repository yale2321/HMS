const express = require('express');
const { createAppointment, getAppointments } = require('../controllers/appointment.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getAppointments)
  .post(restrictTo('SUPER_ADMIN', 'ADMIN', 'RECEPTIONIST', 'PATIENT'), createAppointment);

module.exports = router;