const express = require('express');
const auth = require('../middleware/auth');
const { getJobs, createJob, getRecommendedJobs } = require('../controllers/jobController');

const router = express.Router();

router.get('/', auth, getJobs);
router.post('/', auth, createJob);
router.get('/recommended', auth, getRecommendedJobs);

module.exports = router;
