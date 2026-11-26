const express = require('express');
const { createPatient, getPatients } = require('../controllers/patient.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const { createPatientSchema } = require('../validators/patient.validator');

const router = express.Router();

// Only Admins, Receptionists and Doctors can view all patients
router.use(protect); 

router.route('/')
  .get(restrictTo('SUPER_ADMIN', 'ADMIN', 'DOCTOR', 'RECEPTIONIST'), getPatients)
  .post(restrictTo('SUPER_ADMIN', 'ADMIN', 'RECEPTIONIST'), validate(createPatientSchema), createPatient);

module.exports = router;