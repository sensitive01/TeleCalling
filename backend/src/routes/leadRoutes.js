const express = require('express');
const router = express.Router();
const { getLeads, createLead, updateLead } = require('../controllers/leadController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getLeads).post(protect, createLead);
router.route('/:id').put(protect, updateLead);

module.exports = router;
