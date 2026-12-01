const express = require('express');
const { createAppointment, getAppointments } = require('../controllers/appointment.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.route('/')
  // Anyone logged in with a clinical/admin role can view appointments
  .get(getAppointments) 
  
  // Allow Admins, Receptionists, Patients, AND DOCTORS to create appointments
  .post(restrictTo('SUPER_ADMIN', 'ADMIN', 'RECEPTIONIST', 'PATIENT', 'DOCTOR'), createAppointment);

module.exports = router;