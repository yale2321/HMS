// const express = require('express');
// const router = express.Router();

// const authRoutes = require('./auth.routes');
// const patientRoutes = require('./patient.routes');
// const appointmentRoutes = require('./appointment.routes');
// const dashboardRoutes = require('./dashboard.routes'); // We'll create this quickly below
// const pharmacyRoutes = require('./pharmacy.routes');
// const laboratoryRoutes = require('./laboratory.routes');
// const billingRoutes = require('./billing.routes');
// const ipdRoutes = require('./ipd.routes');

// router.use('/auth', authRoutes);
// router.use('/patients', patientRoutes);
// router.use('/appointments', appointmentRoutes);
// router.use('/dashboard', dashboardRoutes);
// router.use('/pharmacy', pharmacyRoutes);
// router.use('/laboratory', laboratoryRoutes);
// router.use('/billing', billingRoutes);
// router.use('/ipd', ipdRoutes);

// module.exports = router;
const express = require('express');
const router = express.Router();

// Import all route files
const authRoutes = require('./auth.routes');
const patientRoutes = require('./patient.routes');
const appointmentRoutes = require('./appointment.routes');
const dashboardRoutes = require('./dashboard.routes');
const pharmacyRoutes = require('./pharmacy.routes');
const laboratoryRoutes = require('./laboratory.routes');
const billingRoutes = require('./billing.routes');
const ipdRoutes = require('./ipd.routes');

// Mount each router under its base path
router.use('/auth', authRoutes);
router.use('/patients', patientRoutes);
router.use('/appointments', appointmentRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/pharmacy', pharmacyRoutes);
router.use('/laboratory', laboratoryRoutes);
router.use('/billing', billingRoutes);
router.use('/ipd', ipdRoutes);

module.exports = router;