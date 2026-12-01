const express = require('express');
const { getDepartments } = require('../controllers/department.controller');
const { protect } = require('../middleware/auth.middleware');
const router = express.Router();

router.use(protect);
router.get('/', getDepartments);

module.exports = router;