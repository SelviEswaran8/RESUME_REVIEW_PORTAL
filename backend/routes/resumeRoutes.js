const express = require('express');
const auth = require('../middleware/auth');
const {
  upload,
  createResume,
  getResumes,
  getResumeById,
  updateResume,
  deleteResume,
} = require('../controllers/resumeController');

const router = express.Router();

router.post('/', auth, upload.single('resume'), createResume);
router.get('/', auth, getResumes);
router.get('/:id', auth, getResumeById);
router.put('/:id', auth, updateResume);
router.delete('/:id', auth, deleteResume);

module.exports = router;
