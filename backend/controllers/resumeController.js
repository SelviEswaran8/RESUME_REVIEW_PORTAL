const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Resume = require('../models/Resume');
const Job = require('../models/Job');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: function (req, file, cb) {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF and DOCX files are allowed'));
    }
  },
});

const crypto = require('crypto');
const pdf = require('pdf-parse');
const mammoth = require('mammoth');

// Comprehensive skill keywords to extract
const SKILL_KEYWORDS = {
  languages: ['java', 'python', 'c++', 'c#', 'javascript', 'typescript', 'php', 'ruby', 'golang', 'rust', 'kotlin', 'swift', 'objc', 'scala', 'r', 'matlab'],
  frontend: ['html', 'css', 'react', 'vue', 'angular', 'bootstrap', 'tailwind', 'material-ui', 'webpack', 'gulp', 'grunt', 'sass', 'less'],
  backend: ['node.js', 'express', 'spring boot', 'django', 'flask', 'fastapi', 'asp.net', 'laravel', 'rails', 'java', 'go'],
  database: ['mongodb', 'mysql', 'postgresql', 'oracle', 'sql', 'firebase', 'redis', 'cassandra', 'elasticsearch', 'dynamodb'],
  cloud: ['aws', 'azure', 'gcp', 'google cloud', 'heroku', 'vercel', 'netlify'],
  devops: ['docker', 'kubernetes', 'jenkins', 'gitlab', 'github', 'git', 'circleci', 'travis'],
  tools: ['git', 'github', 'gitlab', 'jira', 'slack', 'figma', 'postman', 'rest api', 'graphql'],
  data: ['machine learning', 'data science', 'power bi', 'tableau', 'data analysis', 'pandas', 'numpy', 'tensorflow', 'pytorch'],
  mobile: ['flutter', 'react native', 'android', 'ios', 'xamarin'],
  cms: ['wordpress', 'drupal', 'shopify', 'salesforce'],
  other: ['agile', 'scrum', 'rest', 'microservices', 'oop', 'api']
};

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const extractSkills = (text) => {
  const normalized = text.toLowerCase();
  const extractedSkills = new Set();

  // Helper function to escape regex special characters
  const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  // Search for each skill keyword
  for (const category in SKILL_KEYWORDS) {
    for (const skill of SKILL_KEYWORDS[category]) {
      // Use word boundary matching to avoid partial matches
      const escapedSkill = escapeRegex(skill);
      if (new RegExp(`\\b${escapedSkill}\\b`).test(normalized)) {
        extractedSkills.add(skill.charAt(0).toUpperCase() + skill.slice(1));
      }
    }
  }

  return Array.from(extractedSkills);
};

const generateScore = (skills) => {
  // Score based on number and variety of skills
  if (skills.length >= 15) return Math.min(99, 85 + Math.random() * 14);
  if (skills.length >= 10) return Math.min(99, 75 + Math.random() * 14);
  if (skills.length >= 6) return Math.min(99, 65 + Math.random() * 14);
  if (skills.length >= 3) return Math.min(99, 55 + Math.random() * 14);
  return Math.max(30, 40 + skills.length * 5);
};

const generateStrengths = (skills) => {
  const strengths = [];
  
  if (skills.some(s => ['Java', 'Python', 'C++', 'C#', 'JavaScript', 'Typescript'].some(lang => s.includes(lang)))) {
    strengths.push('Strong Programming Language Knowledge');
  }
  
  if (skills.some(s => ['React', 'Vue', 'Angular', 'Bootstrap', 'Html', 'Css'].some(fw => s.includes(fw)))) {
    strengths.push('Frontend Development Experience');
  }
  
  if (skills.some(s => ['Node.js', 'Express', 'Spring Boot', 'Django', 'Laravel'].some(fw => s.includes(fw)))) {
    strengths.push('Backend Development Skills');
  }
  
  if (skills.some(s => ['Mongodb', 'Mysql', 'Postgresql', 'Oracle', 'Sql'].some(db => s.includes(db)))) {
    strengths.push('Database Knowledge');
  }
  
  if (skills.some(s => ['Aws', 'Azure', 'Gcp', 'Docker', 'Kubernetes'].some(cloud => s.includes(cloud)))) {
    strengths.push('Cloud & DevOps Knowledge');
  }
  
  if (skills.some(s => ['Git', 'Github', 'Gitlab'].some(vc => s.includes(vc)))) {
    strengths.push('Version Control Experience');
  }

  return strengths.slice(0, 5);
};

const generateSuggestions = (skills, missingSkills) => {
  const suggestions = [];

  if (missingSkills.length > 0) {
    suggestions.push(`Learn ${missingSkills[0]}`);
  }

  if (!skills.some(s => ['Docker', 'Kubernetes'].some(tool => s.includes(tool)))) {
    suggestions.push('Add DevOps skills like Docker or Kubernetes');
  }

  if (!skills.some(s => ['Aws', 'Azure', 'Gcp'].some(cloud => s.includes(cloud)))) {
    suggestions.push('Learn cloud platforms for better career prospects');
  }

  if (skills.length < 5) {
    suggestions.push('Expand your technical skill set');
  }

  suggestions.push('Include GitHub projects and portfolio links');
  suggestions.push('Add certifications and achievements');

  return suggestions.slice(0, 4);
};

const createResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Resume file is required' });
    }

    // Read file to extract text for content-based analysis
    const uploadPath = path.join(__dirname, '..', 'uploads', req.file.filename);
    const buffer = fs.readFileSync(uploadPath);

    // Extract text depending on mime type
    let text = '';
    try {
      if (req.file.mimetype === 'application/pdf') {
        const data = await pdf(buffer);
        text = data.text || '';
      } else if (req.file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        const result = await mammoth.extractRawText({ buffer });
        text = result.value || '';
      } else {
        text = buffer.toString('utf8');
      }
    } catch (parseErr) {
      text = buffer.toString('utf8');
    }

    // Extract skills dynamically
    const skills = extractSkills(text);

    // Generate resume score
    const score = Math.round(generateScore(skills));

    // Generate strengths
    const strengths = generateStrengths(skills);

    // Get all jobs to find missing skills
    const allJobs = await Job.find({}) || [];
    const allJobSkills = new Set();
    
    for (const job of allJobs) {
      const jobSkills = job.requiredSkills || [];
      jobSkills.forEach(s => allJobSkills.add(s.toLowerCase()));
    }

    // Find missing skills
    const resumeSkillsLower = new Set(skills.map(s => s.toLowerCase()));
    const missingSkills = Array.from(allJobSkills)
      .filter(skill => !resumeSkillsLower.has(skill))
      .map(s => s.charAt(0).toUpperCase() + s.slice(1))
      .slice(0, 5);

    // Generate suggestions
    const suggestions = generateSuggestions(skills, missingSkills);

    // Calculate matched skills for recommended jobs
    const recommendedJobs = allJobs.map(job => {
      const requiredSkills = (job.requiredSkills || []).map(s => s.toLowerCase());
      const matched = requiredSkills.filter(skill => resumeSkillsLower.has(skill));
      const matchPercentage = requiredSkills.length > 0 
        ? Math.round((matched.length / requiredSkills.length) * 100)
        : 0;
      return {
        jobId: job._id,
        company: job.company,
        jobTitle: job.jobTitle || job.title,
        matchPercentage,
        matchedSkills: matched.map(s => s.charAt(0).toUpperCase() + s.slice(1)),
        missingSkills: requiredSkills
          .filter(skill => !resumeSkillsLower.has(skill))
          .map(s => s.charAt(0).toUpperCase() + s.slice(1))
      };
    }).filter(job => job.matchPercentage > 0)
      .sort((a, b) => b.matchPercentage - a.matchPercentage)
      .slice(0, 10);

    const resume = await Resume.create({
      user: req.user._id,
      userId: req.user._id,
      title: req.body.title || req.file.originalname,
      filename: req.file.filename,
      path: `/uploads/${req.file.filename}`,
      resumeText: text.substring(0, 5000), // Store first 5000 chars
      skills,
      score,
      strengths,
      weaknesses: [],
      suggestions,
      missingSkills,
      recommendedJobs,
      analysis: `Resume analyzed successfully. Found ${skills.length} technical skills and identified career opportunities.`,
      analysisDate: new Date(),
    });

    res.status(201).json(resume);
  } catch (error) {
    console.error('Resume upload error:', error);
    res.status(500).json({ message: 'Failed to upload resume', error: error.message });
  }
};

const getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(resumes);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch resumes' });
  }
};

const getResumeById = async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id });
    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }
    res.json(resume);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch resume' });
  }
};

const updateResume = async (req, res) => {
  try {
    const resume = await Resume.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: req.body },
      { new: true }
    );

    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    res.json(resume);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update resume' });
  }
};

const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id });
    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    if (fs.existsSync(path.join(__dirname, '..', resume.path))) {
      fs.unlinkSync(path.join(__dirname, '..', resume.path));
    }

    await Resume.deleteOne({ _id: req.params.id });
    res.json({ message: 'Resume deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete resume' });
  }
};

module.exports = { upload, createResume, getResumes, getResumeById, updateResume, deleteResume };
