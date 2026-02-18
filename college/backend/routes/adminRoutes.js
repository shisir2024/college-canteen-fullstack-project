const express = require('express');
const { getUsers, getReports } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');
const router = express.Router();

router.get('/users', protect, authorize('admin'), getUsers);
router.get('/reports', protect, authorize('admin'), getReports);

module.exports = router;
