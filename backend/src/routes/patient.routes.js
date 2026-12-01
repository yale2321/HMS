const express = require('express');
const { createPatient, getPatients } = require('../controllers/patient.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const { createPatientSchema } = require('../validators/patient.validator');

const router = express.Router();

router.use(protect); 

router.route('/')
  // View patients
  .get(restrictTo('SUPER_ADMIN', 'ADMIN', 'DOCTOR', 'NURSE', 'RECEPTIONIST'), getPatients)
  // Register patient (Notice RECEPTIONIST is here)
  .post(restrictTo('SUPER_ADMIN', 'ADMIN', 'RECEPTIONIST'), validate(createPatientSchema), createPatient);

module.exports = router;