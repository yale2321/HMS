const express = require('express');
const router = express.Router();

// Import all route files

const departmentRoutes = require('./department.routes');
const authRoutes = require('./auth.routes');
const patientRoutes = require('./patient.routes');
const appointmentRoutes = require('./appointment.routes');
const dashboardRoutes = require('./dashboard.routes');
const pharmacyRoutes = require('./pharmacy.routes');
const laboratoryRoutes = require('./laboratory.routes');
const billingRoutes = require('./billing.routes');
const ipdRoutes = require('./ipd.routes');

// Import the new routes
const doctorRoutes = require('./doctor.routes');
const medicalRecordRoutes = require('./medicalRecord.routes');
const inventoryRoutes = require('./inventory.routes');

// Mount each router under its base path
router.use('/departments', departmentRoutes);
router.use('/auth', authRoutes);
router.use('/patients', patientRoutes);
router.use('/appointments', appointmentRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/pharmacy', pharmacyRoutes);
router.use('/laboratory', laboratoryRoutes);
router.use('/billing', billingRoutes);
router.use('/ipd', ipdRoutes);

// Mount the new routes
router.use('/doctors', doctorRoutes);
router.use('/medical-records', medicalRecordRoutes);
router.use('/inventory', inventoryRoutes);

module.exports = router;
