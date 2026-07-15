const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');
const Resume = require('../models/Resume');
const Job = require('../models/Job');

const router = express.Router();

const adminOnly = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  next();
};

router.get('/users', auth, adminOnly, async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
});

router.get('/resumes', auth, adminOnly, async (req, res) => {
  const resumes = await Resume.find().populate('user', 'name email');
  res.json(resumes);
});

router.get('/jobs', auth, adminOnly, async (req, res) => {
  const jobs = await Job.find().populate('postedBy', 'name email');
  res.json(jobs);
});

module.exports = router;
