// const express = require('express');
// const { createLabRequest, updateLabResult, getLabRequests } = require('../controllers/laboratory.controller');
// const { protect, restrictTo } = require('../middleware/auth.middleware');

// const router = express.Router();

// router.use(protect);

// router.route('/requests')
//   .get(getLabRequests)
//   .post(restrictTo('SUPER_ADMIN', 'ADMIN', 'DOCTOR'), createLabRequest);

// router.put('/requests/:id', restrictTo('SUPER_ADMIN', 'ADMIN', 'LAB_TECHNICIAN'), updateLabResult);

// module.exports = router;
const express = require('express');
const { createLabRequest, updateLabResult, getLabRequests,getLabTests} = require('../controllers/laboratory.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');

const router = express.Router();

// All lab routes require login
router.use(protect);

router.get('/tests', getLabTests); 
// Get all requests & Create a new request
router.route('/requests')
  .get(getLabRequests)
  .post(restrictTo('SUPER_ADMIN', 'ADMIN', 'DOCTOR'), createLabRequest);

// Update a lab result (Used by the "Save Result" button in the modal)
router.put('/requests/:id', restrictTo('SUPER_ADMIN', 'ADMIN', 'LAB_TECHNICIAN'), updateLabResult);

module.exports = router;